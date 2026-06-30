# E-Commerce Product Catalog — MERN Stack Capstone Project

A complete full-stack e-commerce product catalog application built with MongoDB, Express.js, React.js (Vite), and Node.js. Includes JWT authentication, product search/filter/sort/pagination, a persistent shopping cart, and an admin dashboard for product management.

---

## 📁 Project Structure

```
ecommerce-capstone/
├── client/                  # React frontend (Vite)
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/            # Route-level pages
│   │   ├── context/          # Auth & Cart context providers
│   │   ├── services/          # Axios API service modules
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
│
└── server/                  # Express backend
    ├── config/               # DB connection
    ├── controllers/          # Route handler logic
    ├── middleware/            # Auth, validation, error handling
    ├── models/                # Mongoose schemas
    ├── routes/                # Express routers
    ├── server.js
    ├── seed.js                # Sample data seeder
    ├── package.json
    └── .env.example
```

---

## 🚀 Tech Stack

**Frontend:** React.js (Vite), React Router DOM, Axios, CSS
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, express-validator
**Deployment:** Vercel (frontend), Render (backend), MongoDB Atlas (database)

---

## ✨ Features

- **Authentication:** Register, Login, JWT-based session, password hashing with bcrypt
- **Products:** Listing, details, search, category filter, price/rating sort, pagination
- **Cart:** Add/remove items, update quantity, automatic total calculation, persisted to localStorage
- **Admin Dashboard:** Add, edit, delete products (protected, admin-only route)
- **Backend:** RESTful API, full CRUD, centralized error handling, input validation
- **Frontend:** Responsive design (mobile/tablet/desktop), lazy loading & code splitting for all pages

---

## 🛠️ Local Setup Instructions

### Prerequisites
- Node.js v18+ installed
- A MongoDB Atlas account (or local MongoDB instance)
- Git

### 1. Clone / Extract the Project
```bash
cd ecommerce-capstone
```

### 2. Backend Setup
```bash
cd server
npm install
cp .env.example .env
```

Edit `.env` and set your MongoDB connection string and JWT secret:
```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

Run the server:
```bash
npm run dev
```
The API will run at `http://localhost:5000`.

**(Optional) Seed sample products:**
```bash
node seed.js
```

### 3. Frontend Setup
Open a new terminal:
```bash
cd client
npm install
cp .env.example .env
```

Edit `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

Run the frontend:
```bash
npm run dev
```
The app will run at `http://localhost:5173`.

### 4. Create an Admin Account
The **first user to register** is automatically assigned the `admin` role (configured for demo/college submission purposes). Register once to get admin access to `/admin`. All subsequent registrations get the `user` role.

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/auth/register | Public | Register new user |
| POST | /api/auth/login | Public | Login user |
| GET | /api/auth/me | Private | Get current user |

### Products
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/products | Public | List products (search, category, sort, page, limit) |
| GET | /api/products/categories | Public | Get distinct categories |
| GET | /api/products/:id | Public | Get single product |
| POST | /api/products | Admin | Create product |
| PUT | /api/products/:id | Admin | Update product |
| DELETE | /api/products/:id | Admin | Delete product |

**Query params for GET /api/products:** `search`, `category`, `sort` (`price_asc`, `price_desc`, `rating_desc`, `newest`), `page`, `limit`, `minPrice`, `maxPrice`

---

## 🌐 Deployment Guide

### Step 1: MongoDB Atlas (Database)
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and create a free account.
2. Create a new **Cluster** (free tier M0 is sufficient).
3. Under **Database Access**, create a database user with a username/password.
4. Under **Network Access**, add IP address `0.0.0.0/0` (allow access from anywhere) so Render can connect.
5. Click **Connect** → **Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<username>` and `<password>` with your credentials, and add a database name, e.g. `/ecommerce_catalog` before the `?`.

### Step 2: Backend on Render
1. Push your project to a GitHub repository.
2. Go to [render.com](https://render.com) and sign in with GitHub.
3. Click **New** → **Web Service** → select your repository.
4. Configure:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
5. Add Environment Variables (under the Environment tab):
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = a long random secret string
   - `JWT_EXPIRE` = `7d`
   - `CLIENT_URL` = your Vercel frontend URL (you'll update this after Step 3)
   - `PORT` = `5000` (Render sets this automatically, but you may include it)
6. Click **Create Web Service**. Render will build and deploy automatically. Note your backend URL, e.g. `https://ecommerce-api.onrender.com`.

### Step 3: Frontend on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New** → **Project** → select your repository.
3. Configure:
   - **Root Directory:** `client`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add Environment Variable:
   - `VITE_API_URL` = `https://ecommerce-api.onrender.com/api` (your Render backend URL + `/api`)
5. Click **Deploy**. Vercel will build and give you a live URL, e.g. `https://ecommerce-catalog.vercel.app`.

### Step 4: Final Connection
1. Go back to your Render backend's environment variables.
2. Update `CLIENT_URL` to your live Vercel URL (e.g. `https://ecommerce-catalog.vercel.app`).
3. Save — Render will redeploy automatically.
4. Visit your live Vercel URL and test registration, login, browsing, cart, and admin features end-to-end.

---

## 🧪 Testing Checklist
- [ ] Register a new user (first user becomes admin)
- [ ] Login with valid/invalid credentials
- [ ] Browse products, use search bar
- [ ] Filter by category and sort by price/rating
- [ ] Navigate pagination
- [ ] View product details page
- [ ] Add items to cart, update quantity, remove items
- [ ] Checkout flow (requires login)
- [ ] Admin: add, edit, delete a product
- [ ] Visit an invalid route to see 404 page
- [ ] Test responsiveness on mobile, tablet, and desktop widths

---

## 📄 License
This project was developed for educational purposes as a college capstone submission.
