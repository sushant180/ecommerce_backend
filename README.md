# 🛒 E-Commerce Backend API

A production-ready, scalable E-Commerce Backend built with **Node.js**, **Express.js**, **MongoDB/PostgreSQL**, and **AWS Services**. This backend provides complete functionality for user management, product management, authentication, shopping cart operations, wishlist management, password recovery, email notifications, and secure file storage.

## 🚀 Features

### 🔐 Authentication & Authorization

* User Registration
* User Login
* JWT Authentication
* Refresh Token Support
* Role-Based Access Control (Admin/User)
* Protected Routes
* Secure Password Hashing using BCrypt

### 👤 User Management

* User Profile Management
* Update User Details
* Profile Image Upload
* Account Verification
* User Preferences

### 🛍️ Product Management

* Create Products
* Update Products
* Delete Products
* Product Listing
* Product Details API
* Product Search & Filtering
* Product Categories
* Product Image Management

### ❤️ Wishlist Management

* Add to Wishlist
* Remove from Wishlist
* Get Wishlist Items
* Wishlist Synchronization

### 🛒 Shopping Cart

* Add Products to Cart
* Update Cart Quantity
* Remove Products from Cart
* Fetch User Cart
* Cart Total Calculation

### 🔑 Password Recovery

* Forgot Password
* Password Reset via Email
* Secure Reset Tokens
* Password Change Functionality

### 📧 Email Services

* AWS SES Integration
* Welcome Emails
* Password Reset Emails
* Account Verification Emails
* Custom Email Templates

### ☁️ AWS Integration

* AWS S3 for File Storage
* AWS SES for Email Services
* Secure Media Uploads
* Cloud-Based Asset Management

### 🛡️ Security Features

* JWT Authentication
* Password Encryption
* Input Validation
* Secure API Endpoints
* Environment Variable Management
* Rate Limiting
* CORS Protection

---

## 🏗️ Tech Stack

### Backend

* Node.js
* Express.js

### Database

* MongoDB / PostgreSQL

### Authentication

* JWT (JSON Web Tokens)
* BCrypt

### Cloud Services

* AWS S3
* AWS SES

### API Documentation

* REST APIs

### Other Tools

* Multer
* Nodemailer
* dotenv
* Express Validator

---

## 📂 Project Structure

```bash
src/
├── controllers/
├── routes/
├── middleware/
├── models/
├── services/
├── utils/
├── validations/
├── config/
├── templates/
└── app.js
```

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/your-username/ecommerce-backend.git
cd ecommerce-backend
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env
PORT=5000

DATABASE_URL=

JWT_SECRET=
JWT_REFRESH_SECRET=

AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=
AWS_S3_BUCKET=

AWS_SES_FROM_EMAIL=
```

### Start Development Server

```bash
npm run dev
```

### Start Production Server

```bash
npm start
```

---

## 📌 API Modules

| Module   | Features                       |
| -------- | ------------------------------ |
| Auth     | Register, Login, Refresh Token |
| User     | Profile, Update Profile        |
| Products | CRUD Operations                |
| Wishlist | Add, Remove, List              |
| Cart     | Add, Update, Remove            |
| Email    | SES Templates & Notifications  |
| Password | Forgot & Reset Password        |
| Storage  | S3 Upload & Management         |

---

## 🔥 Highlights

* Production Ready Architecture
* Scalable REST APIs
* AWS S3 & SES Integration
* Secure Authentication System
* Reusable Email Templates
* Clean Code Structure
* Modular Design Pattern
* Easy Deployment

---

## 👨‍💻 Author

**Sushant Saini**

Full Stack Developer | Flutter Developer

* React.js
* Node.js
* Flutter
* AWS
* Firebase
* PostgreSQL
* MongoDB

---

## 📄 License

This project is licensed under the MIT License.
