require("dotenv").config();

const fs = require("fs");
const path = require("path");
const { Client } = require("pg");

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("DATABASE_URL is missing. Add it to your .env file first.");
  process.exit(1);
}

const appDatabaseUrl = new URL(databaseUrl);
const databaseName = appDatabaseUrl.pathname.replace("/", "");

if (!databaseName) {
  console.error("DATABASE_URL must include a database name.");
  process.exit(1);
}

const adminDatabaseUrl = new URL(databaseUrl);
adminDatabaseUrl.pathname = "/postgres";

async function createDatabaseIfMissing() {
  const adminClient = new Client({ connectionString: adminDatabaseUrl.toString() });
  await adminClient.connect();

  try {
    const result = await adminClient.query("SELECT 1 FROM pg_database WHERE datname = $1", [databaseName]);

    if (result.rowCount === 0) {
      await adminClient.query(`CREATE DATABASE "${databaseName.replace(/"/g, '""')}"`);
      console.log(`Created database "${databaseName}".`);
    } else {
      console.log(`Database "${databaseName}" already exists.`);
    }
  } finally {
    await adminClient.end();
  }
}

async function runSchema() {
  const schemaPath = path.join(__dirname, "..", "schema.sql");
  const schema = fs.readFileSync(schemaPath, "utf8");
  const appClient = new Client({ connectionString: databaseUrl });

  await appClient.connect();

  try {
    await appClient.query(schema);
    console.log("Database tables are ready.");
  } finally {
    await appClient.end();
  }
}

async function main() {
  await createDatabaseIfMissing();
  await runSchema();
}

main().catch((error) => {
  console.error("Database setup failed:");
  if (error.message) {
    console.error(error.message);
  }
  if (error.code) {
    console.error(`Code: ${error.code}`);
  }
  if (Array.isArray(error.errors)) {
    error.errors.forEach((innerError) => {
      console.error(innerError.message || innerError.code || innerError);
    });
  }
  process.exit(1);
});
