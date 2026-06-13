CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) UNIQUE NOT NULL,
  email VARCHAR(120) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS wallets (
  id SERIAL PRIMARY KEY,
  user_id INTEGER UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS transaction_types (
  id SERIAL PRIMARY KEY,
  code VARCHAR(30) UNIQUE NOT NULL,
  label VARCHAR(80) NOT NULL
);

INSERT INTO transaction_types (code, label) VALUES
  ('ADD_MONEY', 'Add Money'),
  ('SEND_MONEY', 'Send Money'),
  ('QR_PAYMENT', 'QR Payment'),
  ('MOBILE_RECHARGE', 'Mobile Recharge'),
  ('CASH_OUT', 'Cash Out'),
  ('PAY_BILL', 'Pay Bill'),
  ('SAVINGS_DEPOSIT', 'Savings Deposit'),
  ('LOAN_DISBURSEMENT', 'Loan Disbursement'),
  ('REMITTANCE', 'Remittance'),
  ('EDUCATION_FEE', 'Education Fee')
ON CONFLICT (code) DO UPDATE SET label = EXCLUDED.label;

CREATE TABLE IF NOT EXISTS transactions (
  id SERIAL PRIMARY KEY,
  sender_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  receiver_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  transaction_type_id INTEGER NOT NULL REFERENCES transaction_types(id),
  amount NUMERIC(12, 2) NOT NULL,
  note TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
