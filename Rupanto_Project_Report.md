# Rupanto Digital Wallet Web Application

By

**[Your Name]**

ID: **[Your ID]**

Supervised By

**[Teacher Name]**

Department of Computer Science & Engineering  
Faculty of Science, Engineering & Technology  
**[University Name]**

June, 2026

---

## Declaration

This certifies that the project titled **"Rupanto Digital Wallet Web Application"** is the result of my own study and development work for the university lab project. The project demonstrates a web-based fintech wallet system with user registration, login, wallet balance management, money transfer, QR/scan-code payment, bonus management, and service management features.

---

## Acknowledgement

First, I would like to express my gratitude to Allah (SWT) for giving me strength to complete this project successfully. I would also like to thank my respected course teacher for guidance and support throughout the project. I am thankful to my family, friends, and university for their encouragement during the development of this web application.

---

## Abstract

This project, titled **Rupanto**, is a web-based digital wallet application inspired by mobile financial services. The main purpose of the project is to provide a simple online wallet system where users can register, log in, add money, send money, view transactions, generate payment scan codes, pay using scan codes, manage users, and access additional services such as mobile recharge, bill payment, cash out, savings, loan, remittance, education fee, shopping, and travel-related service setup.

The system was developed using **Node.js**, **Express.js**, **PostgreSQL**, **HTML**, **CSS**, **JavaScript**, **Bootstrap**, and QR code generation tools. The backend handles authentication, sessions, wallet transactions, user management, and payment APIs. The frontend provides a responsive user interface with dashboard, transaction history, QR payment, scan-code payment, shopping scan-code generation, bonus management, language selection, and configurable other-services setup.

The project successfully produced a functional fintech demo application suitable for academic presentation. It supports password hashing, OTP-style login verification, wallet balance calculation from transaction history, whole-taka validation, and several wallet service workflows. The system is mainly designed for university lab demonstration and can be improved in the future with stronger production security, database-backed admin panels, SMS OTP delivery, and mobile app support.

---

# Chapter 1: Introduction

## 1.1 Background of the Study

Digital financial services are becoming increasingly important in Bangladesh and around the world. Mobile wallet applications allow users to transfer money, pay bills, recharge mobile balances, make merchant payments, and manage everyday transactions without carrying cash. Applications such as bKash, Nagad, Rocket, and online banking systems have made digital payment systems popular and useful.

However, many users still need simple and understandable wallet systems for learning how digital payments work. A university lab project can demonstrate these concepts through a web application that includes registration, login, wallet balance, money transfer, transaction history, QR payment, and service management.

The **Rupanto Digital Wallet Web Application** was developed in this context. It shows how a digital wallet can be created using web technologies, backend APIs, database design, and user-friendly frontend pages.

## 1.2 Problem Statement

Many demo wallet systems only show static interface designs and do not provide real working features. A useful academic fintech project should allow users to perform practical wallet operations such as registration, login, adding money, sending money, QR/scan-code payment, viewing users, and viewing transactions.

The main problem addressed by this project is the design and implementation of a functional web-based digital wallet system that provides both user-facing wallet operations and administrative-style management features for demonstration and analysis.

## 1.3 Aim and Objectives

The main aim of this project is to design and implement a functional digital wallet web application for academic demonstration.

The specific objectives are:

- To create user registration and login with password hashing.
- To implement OTP-style login verification for extra security demonstration.
- To create wallet balance calculation from transaction records.
- To allow users to add money and send money to other users.
- To support mobile recharge, cash out, bill payment, savings, loan, remittance, and education fee workflows.
- To generate merchant QR/scan codes for payment.
- To create a shopping scan-code generator.
- To allow payment using scan-code text.
- To manage users and transactions.
- To provide English/Bangla language support.
- To allow configurable bonus cards.
- To allow configurable other services such as travel ticket and shopping.
- To use PostgreSQL as the database.

## 1.4 Scope and Limitations

### Scope

The project includes:

- Homepage with fintech interface.
- User registration.
- Login with OTP verification.
- Dashboard with wallet balance.
- Add money and send money.
- Mobile recharge, cash out, bill payment, savings, loan, remittance, education fee.
- User CRUD page.
- Transaction history page.
- QR payment generation.
- Scan-code payment page.
- Shopping scan-code generation.
- Bonus setup and editing.
- Other-services setup and editing.
- English/Bangla language option.

### Limitations

- OTP is shown on the login page for demo purposes instead of being sent by SMS.
- Bonus and other-services setup uses browser localStorage, not PostgreSQL.
- Admin routes are not fully protected.
- The system uses Express session memory storage, which is suitable for demo but not production.
- Real payment gateway integration is not included.
- The project is designed for academic demonstration, not commercial deployment.

## 1.5 Significance of the Project

This project is significant because it demonstrates how a digital wallet system works internally. It combines frontend design, backend APIs, authentication, transaction processing, database storage, QR/scan-code payment, and feature management in one application. It can help students understand fintech software development and database-backed web systems.

## 1.6 Organization of the Report

Chapter 1 introduces the project background, problem statement, objectives, scope, limitations, and significance.  
Chapter 2 discusses related systems and theoretical concepts.  
Chapter 3 explains methodology, requirements, system design, database design, and tools.  
Chapter 4 presents implementation, testing, and results.  
Chapter 5 provides conclusion and future recommendations.

---

# Chapter 2: Literature Review

## 2.1 Review of Relevant Technologies and Vendors

Digital wallet technology is built on several foundational components: secure authentication, transaction management, balance calculation, and payment interface generation. In Bangladesh, leading vendors such as bKash, Nagad, and Rocket have shown how these components integrate into a working financial ecosystem. Their mobile wallet platforms support features like user registration, login, wallet top-up, peer-to-peer transfer, mobile recharge, utility bill payment, merchant QR payments, and transaction history.

Online banking systems also contribute to the broader payment landscape by enabling account-based funds transfer, balance inquiry, and bill settlement. E-commerce payment gateways such as SSL Commerz, Stripe, and PayPal provide checkout flows and merchant payment authorization. Together, these technologies form the practical context for Rupanto by illustrating how digital payments can be organized and delivered.

## 2.2 Review of Relevant Studies and Academic Work

Academic studies on fintech education and digital wallet development commonly highlight the following themes:

- the importance of backend integration in learning environments,
- the need for secure password storage and session control,
- the value of transaction-based balance tracking,
- and the role of QR code or scan-code payments as modern payment interfaces.

Many academic demo systems, however, focus on isolated UI mockups or deliver basic transaction flows without fully implemented backend services. For example, some projects demonstrate only login and transfer screens, while others show only payment checkout without user authentication or data persistence. This gap reduces the educational value for students who need to understand how a wallet system behaves end-to-end.

## 2.3 Identification of Research Gaps and Comparison with Current Work

The main research gaps identified in the current literature and demo projects are:

- Lack of full-stack integration: many demos do not combine frontend pages with a working backend and database.
- Weak authentication: password storage and session management are often omitted or simplified.
- Incomplete transaction logic: wallet balance is sometimes hardcoded or updated without a transaction ledger.
- Limited payment support: few demos include QR/scan-code generation and scan-code payment processing.
- Service scope: most academic systems include only one or two wallet operations, such as transfer or recharge.

The Rupanto project addresses these gaps by offering:

- a Node.js and Express backend connected to PostgreSQL,
- password hashing using bcryptjs and session-based authentication,
- transaction-based wallet balance calculation using a transaction ledger,
- merchant QR/scan-code generation and scan-code payment support,
- multiple wallet service workflows including add money, send money, recharge, cash out, bill payment, savings, loan, remittance, and education fee.

Compared to current academic work, Rupanto offers a broader and more practical demonstration of digital wallet application architecture.

## 2.4 Theoretical Framework Related to the Project

The theoretical framework for Rupanto combines concepts from financial information systems, web application design, and data management:

- Digital Wallet Theory: A digital wallet stores monetary value and enables electronic transfer of funds. In Rupanto, the wallet is represented by transaction records rather than a static balance field.
- Transaction Theory: Financial transactions are the primary units of value transfer. Each wallet operation in Rupanto creates a transaction record with a type, amount, sender, receiver, and timestamp.
- Authentication Theory: Authentication verifies a user's identity before granting access to sensitive operations. Rupanto uses phone/password login with OTP verification and session handling.
- Cryptographic Hashing: Passwords are secured using bcrypt hashing to protect credentials in storage.
- Session Management: Server-side sessions maintain user login state between page requests, enabling protected routes and personalized dashboards.
- QR Code Payment Theory: QR codes encode payment parameters for merchant and shopping payments. Rupanto generates scan codes as a simplified merchant interface.
- RESTful API Design: The backend exposes REST endpoints for frontend pages to create users, submit transactions, and fetch history.
- Database Normalization: Normalized tables reduce data duplication and maintain consistency across users, transactions, and transaction types.

Together, these theoretical foundations support the design and implementation of the Rupanto digital wallet application.

---

# Chapter 3: Methodology / System Analysis and Design

## 3.1 Development Methodology

The project followed an incremental development approach. The system was built module by module:

1. Static homepage design.
2. User registration and login.
3. PostgreSQL database setup.
4. Wallet and transaction logic.
5. Dashboard and transaction history.
6. QR/scan-code payment.
7. User management.
8. Extra wallet service routes.
9. Bonus manager.
10. Other-services manager.
11. English/Bangla language option.
12. Testing and validation.

This approach made it easier to test and improve each part separately.

## 3.2 Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| FR-01 | User Registration | New users can create an account |
| FR-02 | User Login | Users can log in using phone and password |
| FR-03 | OTP Verification | Login requires OTP confirmation |
| FR-04 | View Dashboard | Users can view name and wallet balance |
| FR-05 | Add Money | Users can add money to wallet |
| FR-06 | Send Money | Users can send money by receiver phone |
| FR-07 | Mobile Recharge | Users can recharge a mobile number |
| FR-08 | Cash Out | Users can cash out through agent phone |
| FR-09 | Pay Bill | Users can pay bill using biller and account number |
| FR-10 | Savings | Users can deposit money into savings |
| FR-11 | Loan | Users can receive demo loan amount |
| FR-12 | Remittance | Users can receive remittance |
| FR-13 | Education Fee | Users can pay education fees |
| FR-14 | QR Payment | Merchant can generate QR/scan code |
| FR-15 | Scan Code Payment | User can paste scan code and pay |
| FR-16 | Shopping Scan Code | Shop can generate shopping payment scan code |
| FR-17 | User Management | Users can be viewed, edited, deleted |
| FR-18 | Transaction History | Transactions can be viewed |
| FR-19 | Bonus Management | Bonuses can be added, updated, deleted |
| FR-20 | Other Services | Extra services can be added, updated, deleted |
| FR-21 | Language Option | Interface supports English/Bangla switching |

## 3.3 Non-Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| NFR-01 | Security | Passwords are hashed using bcryptjs |
| NFR-02 | Usability | Interface is simple and responsive |
| NFR-03 | Reliability | Wallet balance is calculated from transactions |
| NFR-04 | Maintainability | Code is separated into server, frontend pages, and CSS |
| NFR-05 | Compatibility | Runs in modern browsers |
| NFR-06 | Validation | Amount accepts whole taka only |
| NFR-07 | Database Support | PostgreSQL stores users, wallets, transaction records |

## 3.4 System Design

### Main Actors

- Visitor
- Registered User
- Admin/Demo Manager

### Main Use Cases

- Register account
- Login and verify OTP
- View dashboard
- Add money
- Send money
- Use wallet services
- Generate QR/scan code
- Pay by scan code
- Manage users
- View transactions
- Manage bonus cards
- Manage other services

## 3.5 Database Design

The database contains the following main tables:

| Table | Purpose |
|---|---|
| users | Stores name, phone, email, password hash |
| wallets | Stores wallet record for each user |
| transaction_types | Stores transaction categories |
| transactions | Stores all money movement records |

Wallet balance is not stored directly as a fixed value. It is calculated from transaction records:

- Incoming transactions increase balance.
- Outgoing transactions decrease balance.

This design reduces duplicate balance data.

## 3.6 Tools and Technologies Used

| Category | Technology | Purpose |
|---|---|---|
| Frontend | HTML, CSS, JavaScript | Web pages and interaction |
| UI Framework | Bootstrap | Form and layout styling |
| Backend | Node.js, Express.js | API and server logic |
| Database | PostgreSQL | Store users and transactions |
| Authentication | express-session, bcryptjs | Login session and password hashing |
| QR Code | qrcodejs | Generate QR/scan code |
| Environment | dotenv | Load environment variables |
| Development Tool | Visual Studio Code | Coding and testing |

---

# Chapter 4: Implementation, Testing and Results

## 4.1 Implementation Details

The backend is implemented in `server.js`. It includes:

- Express server setup.
- PostgreSQL connection pool.
- Session configuration.
- Registration API.
- Login and OTP verification APIs.
- Wallet balance calculation.
- Add money API.
- Send money API.
- QR/scan-code payment API.
- Extra service APIs.
- Users and transactions APIs.

The frontend pages are stored in `public/` and root files:

| File | Purpose |
|---|---|
| index.html | Main homepage |
| script.js | Homepage interactions, bonus manager, other-services manager |
| styles.css | Homepage styling |
| public/app.js | Shared API helper, alerts, language system |
| public/dashboard.html | Wallet dashboard |
| public/login.html | Login and OTP page |
| public/register.html | Registration page |
| public/users.html | User management |
| public/transactions.html | Transaction history |
| public/qr-payment.html | Merchant QR/scan-code generation |
| public/qr-scanner.html | Scan-code payment page |
| public/shopping.html | Shopping scan-code generation |
| public/security-update.html | Security information page |

## 4.2 Testing Procedures

Testing was performed using syntax checks, browser page checks, and API workflow checks.

### Syntax Testing

| File | Result |
|---|---|
| server.js | Passed |
| script.js | Passed |
| public/app.js | Passed |

### Page Loading Test

| Page | Status |
|---|---|
| Home | Passed |
| Login | Passed |
| Register | Passed |
| Dashboard | Passed |
| Users | Passed |
| Transactions | Passed |
| QR Payment | Passed |
| Scan Code Payment | Passed |
| Shopping Scan Code | Passed |
| Security Update | Passed |

### Functional Test Cases

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Register user | Account created | Account created | Passed |
| Login user | OTP returned | OTP returned | Passed |
| Verify OTP | Login completed | Login completed | Passed |
| View profile | User data returned | User data returned | Passed |
| Add money | Balance increases | Transaction created | Passed |
| Send money | Receiver gets money | Transaction created | Passed |
| Mobile recharge | Transaction created | Successful | Passed |
| Cash out | Transaction created | Successful | Passed |
| Pay bill | Transaction created | Successful | Passed |
| Savings | Transaction created | Successful | Passed |
| Loan | Balance credited | Successful | Passed |
| Remittance | Balance credited | Successful | Passed |
| Education fee | Transaction created | Successful | Passed |
| Scan-code pay | Payment completed | Successful | Passed |
| Decimal amount | Should reject | Rejected | Passed |
| Users list | Users displayed | Users returned | Passed |
| Transactions list | Transactions displayed | Transactions returned | Passed |

## 4.3 Results Analysis

The project achieved the main required features. The system can create users, authenticate login with OTP, calculate wallet balance, perform wallet transactions, generate scan codes, and display transaction records. The bonus and other-services managers allow the homepage to be customized without editing code.

## 4.4 Evaluation Against Objectives

| Objective | Status |
|---|---|
| User registration and login | Achieved |
| Password hashing | Achieved |
| OTP-style verification | Achieved |
| Wallet balance calculation | Achieved |
| Add money and send money | Achieved |
| Extra wallet service workflows | Achieved |
| QR/scan-code generation | Achieved |
| Shopping scan-code generation | Achieved |
| User and transaction management | Achieved |
| English/Bangla language support | Achieved |
| Bonus manager | Achieved |
| Other-services manager | Achieved |

---

# Chapter 5: Conclusion and Recommendations

## 5.1 Summary of Achievements

The Rupanto project successfully developed a functional web-based digital wallet demo. It includes user authentication, wallet balance, transaction processing, QR/scan-code payment, shopping scan-code generation, service management, bonus management, transaction history, and language support.

The project is suitable for university lab demonstration because it shows both frontend design and backend database-driven functionality.

## 5.2 Challenges Experienced

| Challenge | Explanation |
|---|---|
| Database connection | PostgreSQL setup required correct `.env` configuration |
| Session handling | Login state needed server-side session management |
| Wallet balance | Balance had to be calculated correctly from transactions |
| QR/scan-code workflow | Camera scanner was replaced with easier scan-code text workflow |
| Validation | Decimal taka values had to be rejected |
| UI management | Bonus and other-services editing needed localStorage logic |

## 5.3 Future Work

Recommended future improvements:

- Add real SMS/email OTP delivery.
- Add admin login and protect admin routes.
- Store bonus and other-services setup in PostgreSQL.
- Add role-based access control.
- Add real payment gateway integration.
- Add transaction receipt download.
- Add automated testing.
- Add mobile app version.
- Improve security for production deployment.

--

# References

[1] "Rupanto Digital Wallet Web Application," student project report, 2026.

[2] bKash Limited, "bKash: Mobile Financial Services in Bangladesh," [Online]. Available: https://www.bkash.com. Accessed: Jun. 13, 2026.

[3] Node.js Documentation, [Online]. Available: https://nodejs.org/en/docs/. Accessed: Jun. 13, 2026.

[4] Express.js Documentation, [Online]. Available: https://expressjs.com/. Accessed: Jun. 13, 2026.

[5] PostgreSQL Documentation, [Online]. Available: https://www.postgresql.org/docs/. Accessed: Jun. 13, 2026.

[6] Bootstrap Documentation, [Online]. Available: https://getbootstrap.com/. Accessed: Jun. 13, 2026.

[7] Google Developers, "Web Fundamentals," [Online]. Available: https://developers.google.com/web. Accessed: Jun. 13, 2026.

[8] npm, "bcryptjs," [Online]. Available: https://www.npmjs.com/package/bcryptjs. Accessed: Jun. 13, 2026.

[9] npm, "express-session," [Online]. Available: https://www.npmjs.com/package/express-session. Accessed: Jun. 13, 2026.

[10] npm, "cors," [Online]. Available: https://www.npmjs.com/package/cors. Accessed: Jun. 13, 2026.

[11] npm, "dotenv," [Online]. Available: https://www.npmjs.com/package/dotenv. Accessed: Jun. 13, 2026.

[12] npm, "pg," [Online]. Available: https://www.npmjs.com/package/pg. Accessed: Jun. 13, 2026.

[13] npm, "qrcodejs," [Online]. Available: https://www.npmjs.com/package/qrcodejs. Accessed: Jun. 13, 2026.

---

# Appendices

## Appendix A: Software Requirements

| Item | Description |
|---|---|
| Node.js | Backend runtime |
| PostgreSQL | Database |
| Browser | Chrome, Edge, or Firefox |
| VS Code | Code editor |
| Internet | CDN assets and development support |

## Appendix B: How to Run the Project

Open terminal in the project folder:

```powershell
npm.cmd run db:setup
npm.cmd start
```

Then open:

```text
http://localhost:3000
```

If the server is already running, open:

```powershell
Start-Process "http://localhost:3000"
```

## Appendix C: Key Source Code Files

| File | Purpose |
|---|---|
| server.js | Express APIs and transaction logic |
| schema.sql | PostgreSQL database structure |
| index.html | Homepage |
| script.js | Homepage dynamic features |
| styles.css | Homepage styling |
| public/app.js | Shared frontend API and language helper |
| public/dashboard.html | Wallet dashboard |
| public/qr-payment.html | Merchant scan-code generation |
| public/qr-scanner.html | Scan-code payment |
| public/shopping.html | Shopping scan-code generation |

