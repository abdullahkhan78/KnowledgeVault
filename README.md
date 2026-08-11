# 📚 Knowledge Vault — AI-Powered Smart Digital Library

A full-stack MERN digital library platform with JWT auth, book management, subscriptions,
AI-based recommendations, and a full admin panel — connected to a **local MongoDB** instance.

### Developed By
- **Hamza Khan** — Team Lead
- **Muhammad Saad Shakeel**
- **Ilham Raza**

---

## 🧱 Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS, React Router DOM, Axios, Framer Motion, react-pdf, Recharts
**Backend:** Node.js, Express.js, MongoDB (local, via Mongoose), JWT, bcrypt, Multer, Nodemailer
**Security:** Helmet, CORS, express-validator, express-rate-limit, centralized error handling

---

## ⚙️ Prerequisites

- Node.js v18+
- **MongoDB installed and running locally** (`mongod` on `mongodb://127.0.0.1:27017`)
  - Install: https://www.mongodb.com/try/download/community
  - Start it with `mongod` (or as a background service) before running the backend

---

## 🚀 Getting Started

### 1. Backend Setup

```bash
cd backend
npm install
```

A `.env` file is already included (copied from `.env.example`) pointing to your local Mongo instance:

```
MONGO_URI=mongodb://127.0.0.1:27017/knowledge_vault
```

Update `JWT_SECRET` and the `SMTP_*` values in `backend/.env` with your own (SMTP is optional in dev —
emails will just log a failure instead of blocking registration/login if not configured).

Seed the database with an admin account, categories, and sample authors:

```bash
npm run seed
```

This creates an admin login:
```
Email: admin@knowledgevault.com
Password: Admin@123
```

Start the backend:

```bash
npm run dev
```

API runs at `http://localhost:5000`.

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173` (Vite dev server is pre-configured to proxy `/api` and `/uploads`
to the backend, and `.env` already points `VITE_API_URL` at `http://localhost:5000/api`).

---

## 📂 Project Structure

```
knowledge-vault/
├── backend/     → Express API, MVC architecture (models/controllers/routes/middleware)
└── frontend/    → React + Vite SPA (pages/components/context/hooks/api)
```

---

## ✨ Key Features

- JWT auth with email verification, forgot/reset password flows
- Book upload (PDF + cover image via Multer), in-browser PDF preview, download with subscription limits
- Search, category/author filters, sorting, pagination
- Wishlist, bookmarks, reading history, download history, notifications
- Free vs Premium subscription plans with download quotas
- Simple explainable AI recommendation engine (reading history + category affinity + popularity fallback)
- Full admin panel: dashboard stats, user management, book/author/category CRUD, analytics charts, reports
- Dark hacker-themed UI with glassmorphism cards and Framer Motion animations throughout

---

## 🔒 Security Notes

- Passwords hashed with bcrypt
- JWT stored client-side in localStorage + sent via Bearer header (cookie fallback also supported)
- Helmet, CORS restricted to `CLIENT_URL`, rate limiting on all `/api` routes (stricter on `/api/auth`)
- All inputs validated server-side with express-validator
- Centralized error handler normalizes Mongoose/JWT/Multer errors into consistent JSON responses
