📚 Digital Library System
A modern, full-stack digital library application that allows users to browse, purchase, and manage digital books with secure payment integration.

https://img.shields.io/badge/React-18.2.0-blue https://img.shields.io/badge/Node.js-Express-green https://img.shields.io/badge/MongoDB-Atlas-green https://img.shields.io/badge/Stripe-Payments-blue https://img.shields.io/badge/PayPal-Integration-blue

✨ Features
🔐 User Authentication
User Registration & Login with secure authentication

Session Management with persistent login state

Protected Routes for authenticated users only

📖 Book Management
Digital Book Catalog with detailed book information

Book Categories and search functionality

Available/Unavailable book status tracking

💳 Payment Integration
Stripe Payments with secure checkout

PayPal Integration for alternative payments

Test Mode for development and testing

Payment Confirmation and receipt handling

🏪 Personal Library
My Library section for purchased books

Read Now functionality (placeholder for digital reader)

Download Options for offline reading

Purchase History with dates and payment methods

🎨 Modern UI/UX
Responsive Design works on all devices

Tailwind CSS for beautiful, consistent styling

Interactive Components with smooth animations

Professional Layout with navigation and footer

🚀 Quick Start
Prerequisites
Node.js (v14 or higher)

MongoDB (local or Atlas)

Stripe Account (for payments)

PayPal Developer Account (for payments)

Installation
Clone the repository

bash
git clone https://github.com/yourusername/digital-library-system.git
cd digital-library-system
Backend Setup

bash
cd backend
npm install

# Create environment file
cp .env.example .env
# Edit .env with your configuration
Frontend Setup

bash
cd frontend
npm install
Environment Configuration

Backend (.env)

env
MONGODB_URI=mongodb://localhost:27017/library
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_SECRET=your_paypal_secret
PORT=5000
NODE_ENV=development
Frontend (.env)

env
VITE_API_URL=http://localhost:5000/api
🏃‍♂️ Running the Application
Start Backend Server

bash
cd backend
npm start
# Server runs on http://localhost:5000
Start Frontend Development Server

bash
cd frontend
npm run dev
# Frontend runs on http://localhost:5173
Seed Sample Data

bash
# Seed books into database
curl -X POST http://localhost:5000/api/books/seed-books
📁 Project Structure
text
digital-library-system/
├── backend/
│   ├── config/
│   │   ├── database.js
│   │   └── paypal.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── bookController.js
│   │   ├── paymentController.js
│   │   └── userController.js
│   ├── models/
│   │   ├── User.js
│   │   └── Book.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── bookRoutes.js
│   │   ├── paymentRoutes.js
│   │   └── userRoutes.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── BookList.jsx
    │   │   ├── MyLibrary.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Home.jsx
    │   │   ├── About.jsx
    │   │   ├── Contact.jsx
    │   │   └── SuccessPage.jsx
    │   ├── App.jsx
    │   ├── UserContext.jsx
    │   └── main.jsx
    └── public/
🛠️ Technology Stack
Frontend
React 18 - Modern UI library

React Router DOM - Client-side routing

Tailwind CSS - Utility-first CSS framework

Context API - State management

Vite - Fast build tool and dev server

Backend
Node.js - Runtime environment

Express.js - Web application framework

MongoDB - NoSQL database

Mongoose - MongoDB object modeling

Stripe - Payment processing

PayPal SDK - PayPal integration

CORS - Cross-origin resource sharing

Payment Integration
Stripe Checkout for card payments

PayPal Smart Buttons for PayPal payments

Secure webhook handling for payment confirmation

Test mode for development

💳 Payment Testing
Stripe Test Cards
bash
# Successful payment
4242 4242 4242 4242 - Any future expiry, any CVC

# Various test scenarios
4000 0000 0000 3220 - 3D Secure authentication
4000 0000 0000 9995 - Insufficient funds
PayPal Sandbox
Use sandbox business accounts

Test with sandbox personal accounts

Guest checkout available

📊 API Endpoints
Authentication
POST /api/auth/register - User registration

POST /api/auth/login - User login

POST /api/auth - Demo authentication

Books
GET /api/books - Get all books

GET /api/books/:id - Get book by ID

POST /api/books/seed-books - Seed sample books

Payments
POST /api/pay/stripe - Create Stripe checkout session

POST /api/pay/paypal - Create PayPal order

POST /api/pay/confirm - Confirm payment and grant access

POST /api/pay/test - Test payment (development)

Users
GET /api/user/:email/books - Get user's purchased books

POST /api/user/:email/books - Add book to user's library

🔧 Development
Adding New Books
Books are stored in MongoDB with the following schema:

javascript
{
  title: String,
  author: String,
  price: Number,
  description: String,
  category: String,
  pages: Number,
  isAvailable: Boolean
}
Customizing Payment Flow
Modify paymentController.js to:

Add new payment providers

Customize webhook handling

Implement refund functionality

Styling Customization
The project uses Tailwind CSS. Customize:

Color scheme in tailwind.config.js

Components in individual React files

Global styles in index.css

🚀 Deployment
Backend Deployment (Heroku/Railway)
bash
# Set environment variables in deployment platform
MONGODB_URI=your_production_mongodb_uri
STRIPE_SECRET_KEY=your_live_stripe_key
PAYPAL_CLIENT_ID=your_live_paypal_client_id
PAYPAL_SECRET=your_live_paypal_secret
NODE_ENV=production
Frontend Deployment (Vercel/Netlify)
bash
# Build command
npm run build

# Environment variables
VITE_API_URL=your_production_api_url
🤝 Contributing
Fork the repository

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

📝 License
This project is licensed under the MIT License - see the LICENSE.md file for details.

🆘 Support
If you encounter any issues:

Check the browser console for errors

Verify MongoDB connection

Ensure payment keys are correctly configured

Check server logs for backend errors

🙏 Acknowledgments
Stripe for payment processing

PayPal for alternative payment options

MongoDB for database services

React and Express.js communities

Tailwind CSS for styling utilities

Built with ❤️ for the digital reading community