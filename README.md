# Online-Book-Store-Backend
A secure and scalable Online Book Store backend built using MongoDB, Express.js, and Node.js (MEN Stack), featuring authentication, book management, search, filtering, sorting, cart , orders and inventory management.


# 📚 Online Book Store Backend

**A RESTful Backend API for an Online Book Store built using the MEN Stack (MongoDB, Express.js, Node.js).**

The Online Book Store Backend is a modular monolithic application designed to manage an online bookstore efficiently. It provides APIs for user authentication, book management, category management, and book searching.

The project focuses on building secure, maintainable, and reliable backend applications using industry-standard development practices.

---

## 🚀 Project Overview

The Online Book Store Backend allows users to explore books and search for books based on different criteria.

Administrators can manage books and categories through dedicated APIs.

### 🎯 Objectives

- Develop a backend system for an online bookstore.
- Implement secure user authentication and authorization.
- Perform CRUD operations for book management.
- Provide book searching and filtering functionality.
- Design RESTful APIs following backend development best practices.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| MongoDB | NoSQL Database |
| Mongoose | Database Modeling |
| Express.js | Backend Framework |
| Node.js | JavaScript Runtime |
| JavaScript | Programming Language |
| JWT | Authentication |
| bcrypt | Password Hashing |
| dotenv | Environment Variables |
| CORS | Cross-Origin Resource Sharing |
| Thunder Client | API Testing |
| Nodemon | Development Server |

---

## 🏗️ Architecture

**Modular Monolithic Architecture**

The application follows a modular monolithic architecture in which all backend modules operate within a single Node.js and Express.js application.

Each module has its own responsibilities, making the application easier to maintain, test, and extend.

### Main Modules

1. **Authentication Module**
   - User Registration
   - User Login
   - Password Hashing
   - JWT Authentication
   - Role-Based Authorization

2. **User Module**
   - Get User Profile
   - Update User Profile
   - Delete User Account
   - Manage User Details

3. **Book Module**
   - Add New Books
   - Get All Books
   - Get Book By ID
   - Update Book Details
   - Delete Books

4. **Category Module**
   - Create Categories
   - Get All Categories
   - Update Categories
   - Delete Categories

5. **Search Module**
   - Search Books By Title
   - Search Books By Author
   - Search Books By Category
   - Filter Books

---

## 📂 Project Structure

```text
Online-Book-Store-Backend/
│
├── config/
│
├── models/
│   ├── userschema.js
│   ├── bookschema.js
│   └── categoryschema.js
│
├── controllers/
│   ├── authcontroller.js
│   ├── usercontroller.js
│   ├── bookcontroller.js
│   └── categorycontroller.js
│
├── routes/
│   ├── authroutes.js
│   ├── userroutes.js
│   ├── bookroutes.js
│   └── categoryroutes.js
│
├── middleware/
│   ├── authmiddleware.js
│   └── adminmiddleware.js
│
├── .env
├── .gitignore
├── server.js
├── package.json
└── README.md
```

*Note: Adjust filenames and folders according to your actual project structure.*

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd Online-Book-Store-Backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
port=3001
mongodburl=YOUR_MONGODB_CONNECTION_STRING
jwttoken=YOUR_SECRET_KEY
```

Replace the MongoDB connection string and JWT secret with your own values.

### 5. Start the Server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

---

## 🔐 Security Features

- Password hashing using bcrypt.
- JWT-based authentication.
- Protected routes using authentication middleware.
- Role-Based Access Control (RBAC).
- Admin-only operations.
- Environment variables for sensitive information.
- Input validation and error handling.

---

## 🧪 API Testing

All backend API endpoints can be tested using **Thunder Client** or Postman.

Testing includes:

- User registration and login.
- JWT token verification.
- Book CRUD operations.
- Category management.
- Book searching and filtering.
- Admin authorization.

---

## 🔮 Future Enhancements

- Shopping cart functionality.
- Order management system.
- Online payment gateway integration.
- Book reviews and rating system.
- Wishlist functionality.
- Pagination and advanced filtering.
- Stock availability management.
- Email notifications for order confirmation.
- Invoice generation.
- Book recommendation system.
- Order tracking functionality.

---

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Building RESTful APIs using Node.js and Express.js.
- Designing MongoDB schemas using Mongoose.
- Implementing authentication and authorization.
- Understanding modular monolithic architecture.
- Performing database CRUD operations.
- Implementing search and filtering functionality.
- Managing relationships between database models.
- Testing backend APIs using Thunder Client.

---

## 👨‍💻 Author

**YANALA SRI VINAY SAI MANIKANTA**

B.Tech – Computer Science and Technology

---

## ⭐ Support

If you find this project useful, consider giving this repository a ⭐ on GitHub!

**Built with ❤️ using MongoDB, Express.js, and Node.js.**


