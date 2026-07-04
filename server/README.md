# E-Commerce Backend API

A RESTful backend API built with **Node.js**, **Express.js**, **MongoDB**, and **JWT Authentication** for an E-Commerce application.

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (JSON Web Token)
* bcryptjs
* CORS
* dotenv

---

## Features

* User Registration
* User Login
* JWT Authentication
* Fetch All Products
* Fetch Single Product
* Add Product to Cart
* Get User Cart
* Remove Product from Cart
* Password Hashing using bcrypt
* Protected Routes using JWT

---

## Project Structure

```text
src/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── auth.controller.js
│   ├── product.controller.js
│   └── cart.controller.js
│
├── middleware/
│   ├── asyncHandler.js
│   ├── auth.middleware.js
│   └── error.middleware.js
│
├── models/
│   ├── User.js
│   ├── Product.js
│   └── Cart.js
│
├── routes/
│   ├── auth.routes.js
│   ├── product.routes.js
│   └── cart.routes.js
│
├── utils/
│   └── generateToken.js
│
├── app.js
└── server.js
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the backend folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

JWT_EXPIRES_IN=7d
```

---

## Run the Project

Development Mode

```bash
npm run dev
```

Production Mode

```bash
npm start
```

---

## API Endpoints

### Authentication

| Method | Endpoint             | Description                            |
| ------ | -------------------- | -------------------------------------- |
| POST   | `/api/auth/register` | Register a new user                    |
| POST   | `/api/auth/login`    | Login user                             |
| GET    | `/api/auth/profile`  | Get logged-in user profile (Protected) |

---

### Products

| Method | Endpoint            | Description          |
| ------ | ------------------- | -------------------- |
| GET    | `/api/products`     | Get all products     |
| GET    | `/api/products/:id` | Get a single product |

---

### Cart

| Method | Endpoint        | Description               |
| ------ | --------------- | ------------------------- |
| POST   | `/api/cart`     | Add product to cart       |
| GET    | `/api/cart`     | Get logged-in user's cart |
| DELETE | `/api/cart/:id` | Remove item from cart     |

---

## Authentication

Protected routes require a JWT token.

Example:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Response Format

Success Response

```json
{
  "success": true,
  "message": "Operation completed successfully.",
  "data": {}
}
```

Error Response

```json
{
  "success": false,
  "message": "Something went wrong."
}
```

---

## Dependencies

* express
* mongoose
* bcryptjs
* jsonwebtoken
* cors
* dotenv
* nodemon

---

## Author

**Aditya Kewat**

Built as part of an E-Commerce coding assignment using the MERN stack.
