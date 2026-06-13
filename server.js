require("dotenv").config();

const express = require("express");
const session = require("express-session");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const path = require("path");
const { Pool } = require("pg");

const app = express();
const port = process.env.PORT || 3000;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 3000
});

app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || "rupanto_secret_key",
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 2 }
}));
app.use(express.static(path.join(__dirname, "public")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
app.get("/index.html", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
app.get("/styles.css", (req, res) => {
  res.sendFile(path.join(__dirname, "styles.css"));
});
app.get("/script.js", (req, res) => {
  res.sendFile(path.join(__dirname, "script.js"));
});

function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ success: false, message: "Please login first" });
  }
  next();
}

async function getUserWithWallet(userId) {
  const result = await pool.query(
    `SELECT users.id, users.name, users.phone, users.email,
            COALESCE(SUM(
              CASE
                WHEN transactions.receiver_id = users.id THEN transactions.amount
                WHEN transactions.sender_id = users.id THEN -transactions.amount
                ELSE 0
              END
            ), 0) AS balance
     FROM users
     JOIN wallets ON wallets.user_id = users.id
     LEFT JOIN transactions ON transactions.receiver_id = users.id OR transactions.sender_id = users.id
     WHERE users.id = $1
     GROUP BY users.id, users.name, users.phone, users.email`,
    [userId]
  );
  return result.rows[0];
}

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ success: true, database: true, message: "Rupanto server and database are running" });
  } catch (error) {
    res.status(503).json({
      success: false,
      database: false,
      message: "Rupanto server is running, but the database is not connected"
    });
  }
});

async function ensureTransactionType(code, label) {
  await pool.query(
    `INSERT INTO transaction_types (code, label)
     VALUES ($1, $2)
     ON CONFLICT (code) DO UPDATE SET label = EXCLUDED.label`,
    [code, label]
  );
}

async function ensureTransactionTypes() {
  await ensureTransactionType("ADD_MONEY", "Add Money");
  await ensureTransactionType("SEND_MONEY", "Send Money");
  await ensureTransactionType("QR_PAYMENT", "QR Payment");
  await ensureTransactionType("MOBILE_RECHARGE", "Mobile Recharge");
  await ensureTransactionType("CASH_OUT", "Cash Out");
  await ensureTransactionType("PAY_BILL", "Pay Bill");
  await ensureTransactionType("SAVINGS_DEPOSIT", "Savings Deposit");
  await ensureTransactionType("LOAN_DISBURSEMENT", "Loan Disbursement");
  await ensureTransactionType("REMITTANCE", "Remittance");
  await ensureTransactionType("EDUCATION_FEE", "Education Fee");
}

async function getBalance(client, userId) {
  const result = await client.query(
    `SELECT COALESCE(SUM(
       CASE
         WHEN receiver_id = $1 THEN amount
         WHEN sender_id = $1 THEN -amount
         ELSE 0
       END
     ), 0) AS balance
     FROM transactions
     WHERE receiver_id = $1 OR sender_id = $1`,
    [userId]
  );
  return Number(result.rows[0].balance);
}

function parseWholeTaka(value) {
  const amount = Number(value);
  if (!Number.isInteger(amount) || amount <= 0) {
    throw new Error("Amount must be a whole taka amount greater than 0");
  }
  return amount;
}

async function insertTransaction(client, senderId, receiverId, typeCode, amount, note) {
  const result = await client.query(
    `INSERT INTO transactions (sender_id, receiver_id, transaction_type_id, amount, note)
     SELECT $1, $2, id, $4, $5
     FROM transaction_types
     WHERE code = $3
     RETURNING id`,
    [senderId, receiverId, typeCode, amount, note]
  );

  if (result.rowCount === 0) {
    throw new Error(`Transaction type ${typeCode} is not configured`);
  }

  return result.rows[0];
}

async function createWalletDebit(req, res, typeCode, defaultNote) {
  let amount;
  try {
    amount = parseWholeTaka(req.body.amount);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
  const note = req.body.note || defaultNote;

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT id FROM wallets WHERE user_id = $1 FOR UPDATE", [req.session.user.id]);

    const balance = await getBalance(client, req.session.user.id);
    if (balance < amount) {
      throw new Error("Insufficient balance");
    }

    await insertTransaction(client, req.session.user.id, null, typeCode, amount, note);
    await client.query("COMMIT");
    res.json({ success: true, message: `${defaultNote} successful` });
  } catch (error) {
    await client.query("ROLLBACK");
    res.status(400).json({ success: false, message: error.message || `${defaultNote} failed` });
  } finally {
    client.release();
  }
}

async function createWalletCredit(req, res, typeCode, defaultNote) {
  let amount;
  try {
    amount = parseWholeTaka(req.body.amount);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
  const note = req.body.note || defaultNote;

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT id FROM wallets WHERE user_id = $1 FOR UPDATE", [req.session.user.id]);
    await insertTransaction(client, null, req.session.user.id, typeCode, amount, note);
    await client.query("COMMIT");
    res.json({ success: true, message: `${defaultNote} successful` });
  } catch (error) {
    await client.query("ROLLBACK");
    res.status(400).json({ success: false, message: error.message || `${defaultNote} failed` });
  } finally {
    client.release();
  }
}

app.post("/register", async (req, res) => {
  const { name, phone, email, password } = req.body;

  if (!name || !phone || !email || !password) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  let client;
  try {
    client = await pool.connect();
    await client.query("BEGIN");
    const hashedPassword = await bcrypt.hash(password, 10);
    const userResult = await client.query(
      "INSERT INTO users (name, phone, email, password) VALUES ($1, $2, $3, $4) RETURNING id, name, phone, email",
      [name, phone, email, hashedPassword]
    );
    await client.query(
      "INSERT INTO wallets (user_id) VALUES ($1)",
      [userResult.rows[0].id]
    );
    await client.query("COMMIT");
    res.status(201).json({ success: true, message: "Registration successful", user: userResult.rows[0] });
  } catch (error) {
    if (client) {
      await client.query("ROLLBACK").catch(() => {});
    }
    const message = error.code === "ECONNRESET"
      ? "PostgreSQL is running but rejecting the app connection."
      : error.detail || error.message || "Registration failed";
    res.status(500).json({ success: false, message });
  } finally {
    if (client) {
      client.release();
    }
  }
});

app.post("/login", async (req, res) => {
  const { phone, password } = req.body;
  const result = await pool.query("SELECT * FROM users WHERE phone = $1", [phone]);
  const user = result.rows[0];

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ success: false, message: "Invalid phone or password" });
  }

  // Generate OTP for testing (4-digit random number)
  const otp = Math.floor(1000 + Math.random() * 9000).toString();
  req.session.tempUser = { id: user.id, name: user.name, phone: user.phone, email: user.email };
  req.session.otp = otp;
  req.session.otpExpiry = Date.now() + 5 * 60 * 1000; // OTP valid for 5 minutes
  
  res.json({ 
    success: true, 
    message: "OTP sent to your phone", 
    requiresOtp: true,
    otp: otp // For testing purposes - remove in production
  });
});

app.post("/verify-otp", (req, res) => {
  const { otp } = req.body;
  
  if (!req.session.tempUser || !req.session.otp) {
    return res.status(400).json({ success: false, message: "Please login first" });
  }
  
  if (Date.now() > req.session.otpExpiry) {
    req.session.tempUser = null;
    req.session.otp = null;
    return res.status(400).json({ success: false, message: "OTP expired. Please login again." });
  }
  
  if (otp !== req.session.otp) {
    return res.status(400).json({ success: false, message: "Invalid OTP" });
  }
  
  // OTP verified, complete login
  req.session.user = req.session.tempUser;
  req.session.tempUser = null;
  req.session.otp = null;
  req.session.otpExpiry = null;
  
  res.json({ success: true, message: "Login successful", user: req.session.user });
});

app.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ success: true, message: "Logout successful" });
  });
});

app.get("/me", requireLogin, async (req, res) => {
  const user = await getUserWithWallet(req.session.user.id);
  res.json({ success: true, user });
});

app.get("/users", async (req, res) => {
  const result = await pool.query(
    `SELECT users.id, users.name, users.phone, users.email, users.created_at,
            COALESCE(SUM(
              CASE
                WHEN transactions.receiver_id = users.id THEN transactions.amount
                WHEN transactions.sender_id = users.id THEN -transactions.amount
                ELSE 0
              END
            ), 0) AS balance
     FROM users
     LEFT JOIN wallets ON wallets.user_id = users.id
     LEFT JOIN transactions ON transactions.receiver_id = users.id OR transactions.sender_id = users.id
     GROUP BY users.id, users.name, users.phone, users.email, users.created_at
     ORDER BY users.id DESC`
  );
  res.json({ success: true, users: result.rows });
});

app.put("/users/:id", async (req, res) => {
  const { id } = req.params;
  const { name, phone, email } = req.body;
  const result = await pool.query(
    "UPDATE users SET name = $1, phone = $2, email = $3 WHERE id = $4 RETURNING id, name, phone, email",
    [name, phone, email, id]
  );

  if (result.rowCount === 0) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  res.json({ success: true, message: "User updated", user: result.rows[0] });
});

app.delete("/users/:id", async (req, res) => {
  const { id } = req.params;
  const result = await pool.query("DELETE FROM users WHERE id = $1", [id]);

  if (result.rowCount === 0) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  res.json({ success: true, message: "User deleted" });
});

app.post("/add-money", requireLogin, async (req, res) => {
  let amount;
  try {
    amount = parseWholeTaka(req.body.amount);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT id FROM wallets WHERE user_id = $1 FOR UPDATE", [req.session.user.id]);
    await insertTransaction(client, null, req.session.user.id, "ADD_MONEY", amount, "Demo add money");
    await client.query("COMMIT");
    res.json({ success: true, message: "Money added successfully" });
  } catch (error) {
    await client.query("ROLLBACK");
    res.status(500).json({ success: false, message: "Add money failed" });
  } finally {
    client.release();
  }
});

app.post("/send-money", requireLogin, async (req, res) => {
  const { receiverPhone } = req.body;
  let amount;
  try {
    amount = parseWholeTaka(req.body.amount);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }

  if (!receiverPhone) {
    return res.status(400).json({ success: false, message: "Receiver phone is required" });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT id FROM wallets WHERE user_id = $1 FOR UPDATE", [req.session.user.id]);
    const senderBalance = await getBalance(client, req.session.user.id);
    const receiver = await client.query("SELECT id FROM users WHERE phone = $1", [receiverPhone]);

    if (receiver.rowCount === 0) {
      throw new Error("Receiver not found");
    }
    if (receiver.rows[0].id === req.session.user.id) {
      throw new Error("You cannot send money to yourself");
    }
    if (senderBalance < amount) {
      throw new Error("Insufficient balance");
    }

    await client.query("SELECT id FROM wallets WHERE user_id = $1 FOR UPDATE", [receiver.rows[0].id]);
    await insertTransaction(client, req.session.user.id, receiver.rows[0].id, "SEND_MONEY", amount, "Money transfer");
    await client.query("COMMIT");
    res.json({ success: true, message: "Money sent successfully" });
  } catch (error) {
    await client.query("ROLLBACK");
    res.status(400).json({ success: false, message: error.message || "Send money failed" });
  } finally {
    client.release();
  }
});

app.post("/mobile-recharge", requireLogin, async (req, res) => {
  const { mobileNumber, operator } = req.body;
  if (!mobileNumber) {
    return res.status(400).json({ success: false, message: "Mobile number is required" });
  }

  req.body.note = req.body.note || `Mobile recharge${operator ? ` (${operator})` : ""}: ${mobileNumber}`;
  await createWalletDebit(req, res, "MOBILE_RECHARGE", "Mobile recharge");
});

app.post("/cash-out", requireLogin, async (req, res) => {
  const { agentPhone } = req.body;
  if (!agentPhone) {
    return res.status(400).json({ success: false, message: "Agent phone is required" });
  }

  req.body.note = req.body.note || `Cash out through agent ${agentPhone}`;
  await createWalletDebit(req, res, "CASH_OUT", "Cash out");
});

app.post("/pay-bill", requireLogin, async (req, res) => {
  const { biller, accountNumber } = req.body;
  if (!biller || !accountNumber) {
    return res.status(400).json({ success: false, message: "Biller and account number are required" });
  }

  req.body.note = req.body.note || `${biller} bill: ${accountNumber}`;
  await createWalletDebit(req, res, "PAY_BILL", "Bill payment");
});

app.post("/savings", requireLogin, async (req, res) => {
  req.body.note = req.body.note || "Savings deposit";
  await createWalletDebit(req, res, "SAVINGS_DEPOSIT", "Savings deposit");
});

app.post("/loan", requireLogin, async (req, res) => {
  req.body.note = req.body.note || "Demo loan disbursement";
  await createWalletCredit(req, res, "LOAN_DISBURSEMENT", "Loan disbursement");
});

app.post("/remittance", requireLogin, async (req, res) => {
  const { senderName } = req.body;
  req.body.note = req.body.note || `Remittance received${senderName ? ` from ${senderName}` : ""}`;
  await createWalletCredit(req, res, "REMITTANCE", "Remittance");
});

app.post("/education-fee", requireLogin, async (req, res) => {
  const { institution, studentId } = req.body;
  if (!institution || !studentId) {
    return res.status(400).json({ success: false, message: "Institution and student ID are required" });
  }

  req.body.note = req.body.note || `${institution} education fee: ${studentId}`;
  await createWalletDebit(req, res, "EDUCATION_FEE", "Education fee payment");
});

app.post("/qr-pay", requireLogin, async (req, res) => {
  const { merchantPhone, note } = req.body;
  let amount;
  try {
    amount = parseWholeTaka(req.body.amount);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }

  if (!merchantPhone) {
    return res.status(400).json({ success: false, message: "Merchant phone is required" });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(
      `INSERT INTO transaction_types (code, label)
       VALUES ($1, $2)
       ON CONFLICT (code) DO UPDATE SET label = EXCLUDED.label`,
      ["QR_PAYMENT", "QR Payment"]
    );
    await client.query("SELECT id FROM wallets WHERE user_id = $1 FOR UPDATE", [req.session.user.id]);
    const payerBalance = await getBalance(client, req.session.user.id);
    const merchant = await client.query("SELECT id FROM users WHERE phone = $1", [merchantPhone]);

    if (merchant.rowCount === 0) {
      throw new Error("Merchant account not found");
    }
    if (merchant.rows[0].id === req.session.user.id) {
      throw new Error("You cannot pay your own QR code");
    }
    if (payerBalance < amount) {
      throw new Error("Insufficient balance");
    }

    await client.query("SELECT id FROM wallets WHERE user_id = $1 FOR UPDATE", [merchant.rows[0].id]);
    await insertTransaction(client, req.session.user.id, merchant.rows[0].id, "QR_PAYMENT", amount, note || "QR merchant payment");
    await client.query("COMMIT");
    res.json({ success: true, message: "QR payment successful" });
  } catch (error) {
    await client.query("ROLLBACK");
    res.status(400).json({ success: false, message: error.message || "QR payment failed" });
  } finally {
    client.release();
  }
});

app.get("/transactions", async (req, res) => {
  const result = await pool.query(
    `SELECT transactions.id, transaction_types.code AS type, transactions.amount, transactions.note, transactions.created_at,
            sender.name AS sender_name, sender.phone AS sender_phone,
            receiver.name AS receiver_name, receiver.phone AS receiver_phone
     FROM transactions
     JOIN transaction_types ON transaction_types.id = transactions.transaction_type_id
     LEFT JOIN users sender ON sender.id = transactions.sender_id
     LEFT JOIN users receiver ON receiver.id = transactions.receiver_id
     ORDER BY transactions.id DESC`
  );
  res.json({ success: true, transactions: result.rows });
});

// Demo endpoint to add balance to users by name (for testing)
app.post("/demo/add-balance", async (req, res) => {
  const { name } = req.body;
  let amount;
  try {
    amount = parseWholeTaka(req.body.amount);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
  
  if (!name) {
    return res.status(400).json({ success: false, message: "Name is required" });
  }
  
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    
    // Find user by name
    const userResult = await client.query("SELECT id FROM users WHERE LOWER(name) = LOWER($1)", [name]);
    
    if (userResult.rowCount === 0) {
      throw new Error(`User "${name}" not found`);
    }
    
    const userId = userResult.rows[0].id;
    
    // Lock wallet and add transaction
    await client.query("SELECT id FROM wallets WHERE user_id = $1 FOR UPDATE", [userId]);
    await insertTransaction(client, null, userId, "ADD_MONEY", amount, `Demo add ${amount} tk`);
    
    await client.query("COMMIT");
    res.json({ success: true, message: `Added ${amount} tk to ${name}'s account` });
  } catch (error) {
    await client.query("ROLLBACK");
    res.status(400).json({ success: false, message: error.message || "Failed to add balance" });
  } finally {
    client.release();
  }
});

function wrapAsyncRoutes() {
  app._router.stack.forEach((layer) => {
    if (!layer.route) return;
    layer.route.stack.forEach((routeLayer) => {
      const handler = routeLayer.handle;
      if (handler.constructor.name !== "AsyncFunction") return;
      routeLayer.handle = (req, res, next) => {
        Promise.resolve(handler(req, res, next)).catch(next);
      };
    });
  });
}

wrapAsyncRoutes();

app.use((error, req, res, next) => {
  console.error("Request failed:", error.message);
  if (res.headersSent) {
    return next(error);
  }
  res.status(500).json({
    success: false,
    message: "Server or database error. Please check the PostgreSQL connection."
  });
});

async function startServer() {
  try {
    await ensureTransactionTypes();
  } catch (error) {
    console.warn("Database setup skipped. DB-backed features will need PostgreSQL:", error.message);
  }

  app.listen(port, () => {
    console.log(`Rupanto server running at http://localhost:${port}`);
  });
}

startServer();
