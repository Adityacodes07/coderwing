# MERN E-Commerce Application

A full-stack E-Commerce web application built using the **MERN Stack**. The application provides user authentication, product browsing, and cart management with JWT-based authentication.

---

## 🚀 Features

### Authentication
- User Registration
- User Login
- Password Hashing using bcryptjs
- JWT Authentication
- Protected Routes

### Products
- View All Products
- View Product Details
- Responsive Product Grid

### Cart
- Add Product to Cart
- View Cart
- Remove Product from Cart
- Total Price Calculation

### Frontend
- React + Vite
- React Router DOM
- Context API
- Axios
- Tailwind CSS
- Responsive Design

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- MVC Architecture

---

## Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- Context API

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv
- cors

---

# Project Structure

```
E-Commerce/
│
├── client/
│
│   ├── src/
│   │
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
│
└── server/
    │
    ├── src/
    │
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── utils/
    ├── data/
    │
    ├── app.js
    ├── server.js
    └── seed.js
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/Adityacodes07/coderwing.git
cd coderwing
```

---

## Backend Setup

```bash
cd server

npm install
```

Create a `.env` file.

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_URI

JWT_SECRET=YOUR_SECRET_KEY

JWT_EXPIRES_IN=7d
```

Run backend

```bash
npm run dev
```

---

## Frontend Setup

In a second terminal, from the repository root:

```bash
cd client

npm install

npm run dev
```

---

# API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |
| GET | /api/auth/profile | Get Logged-in User |

---

## Products

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/products | Fetch All Products |
| GET | /api/products/:id | Fetch Single Product |

---

## Cart

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/cart | Add Product to Cart |
| GET | /api/cart | Fetch User Cart |
| DELETE | /api/cart/:id | Remove Product From Cart |

---

# Authentication

Protected APIs require a JWT Token.

Example

```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

# Frontend Pages

- Login
- Register
- Home
- Cart
- 404 Page

---

# Folder Overview

## Frontend

```
components/
    Navbar.jsx
    ProductCard.jsx
    ProtectedRoute.jsx
    PublicRoute.jsx

context/
    AuthContext.jsx

pages/
    Login.jsx
    Register.jsx
    Home.jsx
    Cart.jsx

services/
    api.js
    authService.js
    productService.js
    cartService.js
```

---

## Backend

```
controllers/
    auth.controller.js
    product.controller.js
    cart.controller.js

models/
    User.js
    Product.js
    Cart.js

routes/
    auth.routes.js
    product.routes.js
    cart.routes.js

middleware/
    auth.middleware.js
    asyncHandler.js
    error.middleware.js
```

---

# Application Flow

```
Register
      │
      ▼
Login
      │
      ▼
JWT Generated
      │
      ▼
Protected Home Page
      │
      ▼
Fetch Products
      │
      ▼
Add Product To Cart
      │
      ▼
View Cart
      │
      ▼
Remove Product
```

---

# Future Improvements

- Product Search
- Product Categories
- Quantity Update
- Wishlist
- Checkout
- Payment Gateway Integration
- Order History
- Admin Dashboard

---

# Author

**Aditya Kewat**

MERN Stack Developer

```
GitHub : https://github.com/Adityacodes07

LinkedIn : https://www.linkedin.com/in/aditya-kewat-bb2b38228/
```

---

## Assignment Features Completed

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Fetch Products
- Add to Cart
- View Cart
- Remove from Cart
- Responsive UI
- MERN Stack
