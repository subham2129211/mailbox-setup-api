# 📬 Mailbox Setup API

A Node.js + Express + TypeScript REST API for managing user registration, login, and mailbox creation — with optional frontend UI. Built using MySQL and JWT authentication. Perfect for backend internship demos or SaaS starter kits.

---

## 🚀 Features

-  User Registration (with hashed password)
-  User Login (returns JWT)
-  Create Mailboxes (protected route)
-  Get All Mailboxes (protected route)
-  MongoDB Logging (optional)
-  CSV Upload & Report Download (optional bonus)
-  Bonus UI: Minimal HTML frontend for demo/testing

---

## 🛠 Tech Stack

- **Backend:** Node.js, Express, TypeScript
- **Database:** MySQL
- **Auth:** JWT (Bearer Token)
- **Optional Logging:** MongoDB
- **Frontend (Optional):** HTML + JS (served via Express static)

---

## 📁 Folder Structure

mailbox-setup-api/
├── public/ # Optional frontend
│ └── index.html
├── reports/ # For download reports (optional)
├── src/
│ ├── controllers/
│ ├── routes/
│ ├── services/
│ ├── types/
│ ├── uploads/ # CSV uploads
│ └── index.ts # Server entry
├── .env
├── tsconfig.json
├── package.json
└── README.md

---

## ⚙️ Installation

### 1. Clone Repo

```bash
git clone https://github.com/your-username/mailbox-setup-api.git
cd mailbox-setup-api

2. Install Dependencies

npm install

3. Configure .env
Create a .env file in the root:

PORT=3002
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=yourpassword
MYSQL_DATABASE=mailbox_db
JWT_SECRET=your_jwt_secret
MONGO_URI=mongodb://localhost:27017/mailboxlogs  # Optional

4. Setup MySQL Database

Run the following SQL:

CREATE DATABASE mailbox_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE mailboxes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  mailbox_name VARCHAR(255),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

5. Start Server

npm run dev
🧪 API Endpoints
Base URL: http://localhost:3002

🔐 Auth
POST /api/auth/register

{ "email": "user@example.com", "password": "secret" }

POST /api/auth/login

{ "email": "user@example.com", "password": "secret" }

Returns:

{ "token": "jwt-token-here" }

📬 Mailbox

POST /api/mailbox
Headers: Authorization: Bearer <token>

{ "mailbox_name": "My First Mailbox" }

GET /api/mailbox

Headers: Authorization: Bearer <token>

Returns:

[
  { "id": 1, "mailbox_name": "My First Mailbox" },
  ...
]

🌐 Frontend UI (Optional)

Visit: http://localhost:3002
Includes:

Register

Login (stores JWT)

Create Mailbox

List Mailboxes

📦 Sample .env

PORT=3002
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=root123
MYSQL_DATABASE=mailbox_db
JWT_SECRET=supersecretjwt