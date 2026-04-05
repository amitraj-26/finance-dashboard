Documentation link: https://drive.google.com/file/d/19eprrgF83UnSchfFtoTu0oXksWn7oke1/view?usp=drivesdk
Frontend link(client) : https://finance-dashboard-yloh.onrender.com/
Bakendlink(server): https://finance-dashboard-amit.vercel.app/

## 📡 API Documentation

### 🔐 Auth APIs

#### Register
POST /api/auth/register

Body:
{
  "name": "User",
  "email": "user@test.com",
  "password": "123456",
  "role": "ADMIN"
}
---
#### Login
POST /api/auth/login

Response:
{
  "accessToken": "...",
  "user": {
    "id": 1,
    "role": "ADMIN"
  }
}

---

### 📊 Records APIs

#### Get Records
GET /api/records

Authorization: Bearer Token

---

#### Create Record
POST /api/records

Body:
{
  "amount": 1000,
  "type": "expense",
  "category": "food",
  "date": "2026-04-05T00:00:00.000Z"
}

---

#### Update Record
PUT /api/records/:id

---

#### Delete Record
DELETE /api/records/:id

---

### 📈 Dashboard

GET /api/dashboard/summary

---

### 👑 Admin

#### Get All Users + Transactions
GET /api/admin/users

---

## 🔑 Authentication

All protected routes require:

Authorization: Bearer <token>
