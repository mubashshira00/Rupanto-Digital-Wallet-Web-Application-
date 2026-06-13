# Rupanto Fintech Demo

Rupanto is a university fintech demo app inspired by mobile wallet workflows. It includes user registration, login, wallet balances, add-money, send-money, user management, and transaction history pages.

## Features

- User registration and login with hashed passwords
- Session-based authentication
- Wallet balance calculated from transaction history
- Add money to a wallet
- Send money to another user by phone number
- View users and transactions
- PostgreSQL database schema and setup script

## Tech Stack

- Node.js
- Express
- PostgreSQL
- `pg` for database access
- `bcryptjs` for password hashing
- `express-session` for login sessions
- Static HTML, CSS, and JavaScript in `public/`

## Project Structure

```text
.
|-- public/
|   |-- dashboard.html
|   |-- login.html
|   |-- register.html
|   |-- transactions.html
|   |-- users.html
|   |-- qr-scanner.html
|   |-- app.js
|   `-- app-style.css
|-- scripts/
|   `-- setup-db.js
|-- schema.sql
|-- server.js
|-- package.json
|-- .env.example
`-- README.md
```

## Requirements

- Node.js installed
- PostgreSQL installed and running
- A PostgreSQL user that can create databases

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file from `.env.example`:

```bash
PORT=3000
DATABASE_URL=postgres://postgres:your_password@localhost:5432/rupanto
SESSION_SECRET=rupanto_secret_key
```

Update `your_password` with your local PostgreSQL password.

3. Create the database and tables:

```bash
npm run db:setup
```

4. Start the app:

```bash
npm start
```

5. Open the app in your browser:

```text
http://localhost:3000
```

## Available Scripts

- `npm start` - starts the Express server
- `npm run dev` - starts the Express server
- `npm run db:setup` - creates the PostgreSQL database if needed and runs `schema.sql`

## Main Pages

- `/login.html` - login page
- `/register.html` - registration page
- `/dashboard.html` - wallet dashboard
- `/users.html` - user list and management
- `/transactions.html` - transaction history
- `/qr-scanner.html` - QR scanner page

## Main API Routes

- `GET /api/health` - checks server and database connection
- `POST /register` - creates a user and wallet
- `POST /login` - logs in a user
- `POST /logout` - logs out the current user
- `GET /me` - returns the logged-in user with wallet balance
- `GET /users` - returns all users
- `PUT /users/:id` - updates a user
- `DELETE /users/:id` - deletes a user
- `POST /add-money` - adds money to the logged-in user's wallet
- `POST /send-money` - sends money to another user
- `GET /transactions` - returns transaction history

## Database Design

The database is organized in 3NF:

- `users` stores user account details.
- `wallets` stores one wallet record per user and references `users`.
- `transaction_types` stores transaction type codes such as `ADD_MONEY` and `SEND_MONEY`.
- `transactions` stores money movement records and references users plus `transaction_types`.
- Wallet balances are derived from `transactions`, so balance data is not duplicated in `wallets`.

## Notes

This is a demo project, so review security settings before using it in production. In particular, use a strong `SESSION_SECRET`, protect admin-style routes, and configure CORS for trusted origins only.
