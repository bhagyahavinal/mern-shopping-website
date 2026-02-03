# Simple MERN Shopping Website

## Project Overview

This project is a basic e-commerce shopping website developed using the MERN stack (MongoDB, Express.js, React.js, Node.js).

The system supports two user roles:
- Admin
- Customer

It is built strictly according to the assignment SOP requirements.

---

## Features

### Admin Module
- Secure login using JWT authentication
- Add new products with:
  - Product Name
  - Price
  - Image
  - Description
  - Category
- View all products
- Edit product details
- Delete products

(Note: Inventory/stock management is not included as per assignment scope)

---

### Customer Module
- Secure login using JWT authentication
- View available products
- Search and filter products by category
- Add products to cart
- Place orders (demo checkout)
- Order details stored in MongoDB

(No payment gateway integration as per assignment instructions)

---

## Technology Stack

### Frontend
- React.js

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JSON Web Token (JWT)

---

## Setup Instructions

### Backend Setup

1. Navigate to backend folder
2. Install dependencies:

npm install

3. Start backend server:

node server.js

---

### Frontend Setup

1. Navigate to frontend folder
2. Install dependencies:

npm install

3. Start frontend:

npm run dev

---

## API Endpoints

Authentication:
- POST /register-secure
- POST /login-secure

Products:
- GET /products
- POST /products
- PUT /products/:id
- DELETE /products/:id

Orders:
- POST /orders
- GET /orders

---

## Deliverables Included

- Fully functional MERN shopping website
- GitHub repository with clean code
- README documentation
- Demo video showing:
  - Admin flow
  - Customer flow
  - Core features

---

## Conclusion

This project fulfills all the requirements mentioned in the assignment SOP, including:

- Admin CRUD operations
- Customer shopping functionality
- Secure authentication
- MongoDB integration
- MERN stack implementation

The application is simple, responsive, and follows best practices for a basic e-commerce system.
