# E-Commerce Web Application

A starter full-stack e-commerce project with a Node.js + Express backend and React frontend.

## Features

- Product catalog
- Add to cart and checkout flow
- User login and role-based access (Admin/User)
- Backend APIs for product and order management
- MySQL database integration with Sequelize ORM

## Setup

1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Create a MySQL database:
   ```bash
   mysql -u root -p
   > CREATE DATABASE ecommerce;
   > EXIT;
   ```
3. Copy `.env.example` to `.env` and configure MySQL:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=ecommerce
   DB_PORT=3306
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```
4. Seed the database:
   ```bash
   npm run seed
   ```
5. Start backend:
   ```bash
   npm run dev
   ```
6. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

## Default admin

- Email: `admin@example.com`
- Password: `Admin@123`
