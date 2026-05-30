# 🛒 FlipMart – Modern Full Stack E-Commerce Platform

FlipMart is a modern full-stack e-commerce application designed to provide a smooth and responsive online shopping experience. The platform allows users to browse products, manage their cart, place orders, track purchases, and manage delivery information through a clean and intuitive interface.

---

## ✨ Key Features

### 🔐 Authentication & User Management

- Secure authentication using Clerk
- User registration and login
- Session management
- Protected user-specific data

### 🛍️ Product Experience

- Product listing page
- Product details page
- Responsive product cards
- Dynamic product information display

### 🛒 Shopping Cart

- Add products to cart
- Increase and decrease quantity
- Remove items from cart
- Persistent cart storage
- Real-time cart updates

### 📦 Order Management

- Place orders seamlessly
- Order history tracking
- Detailed order information page
- Product-wise order records
- Download invoice functionality

### 📍 Address Management

- Save delivery addresses
- Edit existing addresses
- Multiple address support
- Address validation

### ⭐ Customer Experience

- Product rating interface
- Return request submission
- Order status timeline
- Interactive notifications
- Mobile-first responsive design

---

## 🚀 Technology Stack

### Frontend

- React.js
- Vite
- React Router DOM
- Axios
- React Icons
- React Toastify
- Lucide React

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### Authentication

- Clerk

### Deployment

- Vercel (Frontend)
- Render (Backend)
- MongoDB Atlas (Database)

---

## 📂 Project Architecture

```text
FlipMart
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── context
│   │   ├── assets
│   │   └── routes
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── .env
│
├── backend
│   ├── models
│   ├── routes
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── README.md
└── .gitignore
```

---

## ⚙️ Local Setup

### Clone Repository

```bash
git clone <repository-url>
cd FlipMart
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

---

## 🔑 Environment Variables

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000
VITE_CLERK_PUBLISHABLE_KEY=YOUR_CLERK_PUBLISHABLE_KEY
```

### Backend (.env)

```env
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
PORT=5000
```

---

## 🎯 Core Functionalities

- Authentication & Authorization
- Product Browsing
- Shopping Cart Management
- Dynamic Quantity Handling
- Order Placement Workflow
- Order History Tracking
- Address Management System
- Product Rating Interface
- Return Request Handling
- Responsive User Interface
- Deployment Ready Architecture

---

## 📈 Future Enhancements

- MongoDB-based cloud cart synchronization
- Wishlist functionality
- Payment gateway integration
- Product search and filtering
- Order status automation
- Admin dashboard
- Review and feedback storage
- Recommendation system

---

## 🌐 Deployment Ready

The application is structured for modern cloud deployment:

- Frontend → Vercel
- Backend → Render
- Database → MongoDB Atlas
- Authentication → Clerk

This architecture enables scalability, maintainability, and smooth deployment workflows for future enhancements.
