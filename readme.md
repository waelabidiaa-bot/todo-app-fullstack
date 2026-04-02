# Todo App – Full Stack with JWT Authentication

A production‑ready todo application with user authentication.  
- **Frontend:** React (Vite) + React Router DOM + custom CSS (beige theme)  
- **Backend:** Node.js + Express + MongoDB + JWT + bcrypt  

Users can register, log in, and manage their personal todos. All todo operations are protected and scoped to the logged‑in user.

---

## Features

- User registration & login with JWT authentication
- Protected routes (only authenticated users can access `/todos`)
- Full CRUD for todos (Create, Read, Update, Delete)
- Responsive design (mobile‑friendly)
- Secure password hashing (bcrypt)
- MongoDB database for persistence
- Clean, modern beige/white UI with custom CSS

---

## Tech Stack

### Frontend
- React 18
- Vite (build tool)
- React Router DOM v6
- Fetch API (no extra HTTP client)
- LocalStorage for token persistence

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv
- CORS

---


---

## Prerequisites

- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/waelabidiaa-bot/todo-app-fullstack
cd todo-app
