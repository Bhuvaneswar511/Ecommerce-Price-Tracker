# E-Commerce Price Tracker - Project Documentation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [Architecture](#architecture)
5. [Project Structure](#project-structure)
6. [Implementation Details](#implementation-details)
7. [API Documentation](#api-documentation)
8. [Setup Instructions](#setup-instructions)
9. [Future Enhancements](#future-enhancements)

---

## 🎯 Project Overview

**E-Commerce Price Tracker** is a full-stack web application that helps users track product prices across multiple e-commerce platforms (Amazon, Flipkart, etc.). Users can add products, set target prices, and receive email notifications when prices drop below their threshold.

### Key Capabilities
- 🔍 Real-time price scraping from e-commerce websites
- 📊 Historical price tracking with visual graphs
- 🔔 Automated email alerts for price drops
- 👤 User authentication and authorization
- ⏰ Daily automated price checks via cron jobs

---

## ✨ Features

### 1. **User Authentication**
- User registration with secure password hashing
- Login with JWT token-based authentication
- Protected routes requiring authentication

### 2. **Product Tracking**
- Add products by URL (Amazon, Flipkart supported)
- Set custom price thresholds for alerts
- View all tracked products in a dashboard
- Delete products from tracking list

### 3. **Price Scraping**
- Real-time price extraction from product pages
- Automatic product name detection
- Platform detection (Amazon/Flipkart)
- Fallback handling for unsupported platforms

### 4. **Price History**
- Visual line chart showing price trends over time
- Date-wise price tracking
- Interactive graphs using Chart.js

### 5. **Email Notifications**
- Beautiful HTML email templates
- Triggered when price drops below threshold
- Shows price comparison and savings
- Direct product links

### 6. **Automated Updates**
- Daily cron job at 9:00 AM
- Checks all tracked products
- Updates price history
- Sends alerts automatically

---

## 🛠 Technology Stack

### **Frontend**

| Technology | Version | Purpose | Why Used |
|------------|---------|---------|----------|
| **React.js** | 18.x | UI Library | Component-based architecture, virtual DOM for performance, large ecosystem |
| **React Router** | 6.x | Client-side routing | SPA navigation, protected routes, URL management |
| **Chart.js** | 4.x | Data visualization | Price history graphs, responsive charts, easy integration |
| **react-chartjs-2** | 5.x | React wrapper for Chart.js | React-friendly API for Chart.js |
| **CSS3** | - | Styling | Custom styles, gradients, animations, responsive design |
| **Axios** (implicit) | - | HTTP requests | API communication (via fetch API) |

### **Backend**

| Technology | Version | Purpose | Why Used |
|------------|---------|---------|----------|
| **Node.js** | 18.x+ | Runtime environment | JavaScript on server, non-blocking I/O, large package ecosystem |
| **Express.js** | 4.x | Web framework | RESTful API creation, middleware support, routing |
| **MongoDB** | 6.x | Database | NoSQL flexibility, JSON-like documents, schema-less design |
| **Mongoose** | 8.x | ODM (Object Data Modeling) | Schema definition, data validation, query building |
| **bcryptjs** | 2.x | Password hashing | Secure password storage, salt generation |
| **jsonwebtoken (JWT)** | 9.x | Authentication | Stateless authentication, token-based security |
| **Axios** | 1.x | HTTP client | Web scraping, external API calls |
| **Cheerio** | 1.x | HTML parsing | DOM manipulation, web scraping selector queries |
| **Nodemailer** | 6.x | Email service | SMTP email sending, HTML templates |
| **node-cron** | 3.x | Task scheduling | Automated daily price checks |
| **dotenv** | 16.x | Environment variables | Secure configuration management |
| **CORS** | 2.x | Cross-Origin Resource Sharing | Frontend-backend communication |

---

## 🏗 Architecture

### **System Architecture**

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                      │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              React Frontend (Port 3000)              │   │
│  │  - Landing Page                                      │   │
│  │  - Login/Register                                    │   │
│  │  - Dashboard                                         │   │
│  │  - Price History Graph                               │   │
│  └────────────────────┬────────────────────────────────┘   │
└────────────────────────┼────────────────────────────────────┘
                         │ HTTP/REST API
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   Express.js Backend (Port 5000)             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Auth API   │  │ Products API │  │  Alerts API  │     │
│  │  /api/auth   │  │/api/products │  │ /api/alerts  │     │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘     │
│         │                  │                  │              │
│         ▼                  ▼                  ▼              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Middleware Layer                         │  │
│  │  - Authentication (JWT)                               │  │
│  │  - CORS                                               │  │
│  │  - Body Parser                                        │  │
│  └──────────────────────────────────────────────────────┘  │
│                           │                                  │
│         ┌─────────────────┼─────────────────┐              │
│         ▼                 ▼                 ▼               │
│  ┌──────────┐     ┌──────────┐     ┌──────────┐          │
│  │  User    │     │ Product  │     │  Alert   │           │
│  │  Model   │     │  Model   │     │  Model   │           │
│  └────┬─────┘     └────┬─────┘     └────┬─────┘          │
└───────┼────────────────┼──────────────────┼────────────────┘
        │                │                  │
        ▼                ▼                  ▼
┌─────────────────────────────────────────────────────────────┐
│                    MongoDB Database                          │
│  ┌──────────┐  ┌──────────────┐  ┌──────────┐             │
│  │  users   │  │   products   │  │  alerts  │              │
│  └──────────┘  └──────────────┘  └──────────┘             │
└─────────────────────────────────────────────────────────────┘

        External Services                Background Jobs
┌─────────────────────────┐      ┌─────────────────────────┐
│  E-Commerce Websites    │      │   Cron Scheduler        │
│  - Amazon               │◄─────┤   (Daily 9:00 AM)       │
│  - Flipkart            │      │   - Price Scraper       │
│                        │      │   - Email Sender        │
└─────────────────────────┘      └─────────────────────────┘
         ▲
         │ Web Scraping
         │ (Axios + Cheerio)
         │
┌─────────────────────────┐
│   Email Service         │
│   (Gmail SMTP)          │
│   - Nodemailer          │
└─────────────────────────┘
```

---

## 📁 Project Structure

```
ecommerce-price-tracker/
│
├── frontend/                          # React Frontend
│   ├── public/
│   │   ├── index.html                # HTML template
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/
│   │   │   ├── Landing.js            # Landing page component
│   │   │   ├── PriceGraph.js         # Chart.js price history graph
│   │   │   └── ProtectedRoute.js     # Route protection HOC
│   │   ├── pages/
│   │   │   ├── Login.js              # Login page
│   │   │   ├── Login.css             # Login styles
│   │   │   ├── Register.js           # Registration page
│   │   │   ├── Dashboard.js          # Main dashboard
│   │   │   ├── AddProduct.js         # Add product form
│   │   │   └── Alerts.js             # Alerts page
│   │   ├── App.js                    # Main app component with routes
│   │   ├── App.css                   # Global styles
│   │   └── index.js                  # React entry point
│   ├── package.json                  # Frontend dependencies
│   └── package-lock.json
│
├── backend/                           # Express.js Backend
│   ├── middleware/
│   │   └── authMiddleware.js         # JWT authentication middleware
│   ├── models/
│   │   ├── User.js                   # User schema (name, email, password)
│   │   ├── Product.js                # Product schema (url, price, history)
│   │   └── Alert.js                  # Alert schema (message, timestamp)
│   ├── routes/
│   │   ├── authRoutes.js             # Auth endpoints (login, register)
│   │   ├── productRoutes.js          # Product CRUD + price history
│   │   └── alertRoutes.js            # Alert listing
│   ├── utils/
│   │   ├── priceScraper.js           # Web scraping logic (Axios + Cheerio)
│   │   └── emailService.js           # Email sending (Nodemailer)
│   ├── jobs/
│   │   └── priceUpdateJob.js         # Cron job for daily price checks
│   ├── server.js                     # Express app setup and MongoDB connection
│   ├── checkUsers.js                 # Utility to check DB users
│   ├── testScraper.js                # Scraper testing script
│   ├── .env                          # Environment variables (EMAIL_USER, EMAIL_PASSWORD)
│   ├── .env.example                  # Template for .env
│   ├── package.json                  # Backend dependencies
│   └── package-lock.json
│
├── README.md                          # Basic project readme
├── PRICE_TRACKING.md                 # Price scraping documentation
├── EMAIL_SETUP.md                    # Email notification setup guide
├── PROJECT_DOCUMENTATION.md          # This file
└── .gitignore                        # Git ignore rules
```

---

## 🔍 Implementation Details

### **1. User Authentication Flow**

**Technology**: JWT (JSON Web Tokens), bcryptjs

**Process**:
```
1. Registration:
   User submits: name, email, password
   → bcryptjs hashes password (salt rounds: 10)
   → User saved to MongoDB
   → Response: Success message

2. Login:
   User submits: email, password
   → Find user by email
   → bcrypt.compare() validates password
   → jwt.sign() generates token (expires in 1 day)
   → Response: JWT token

3. Protected Routes:
   Client includes token in Authorization header
   → authMiddleware extracts and verifies token
   → Decodes user ID from token
   → Attaches req.user for route access
```

**Why JWT?**
- Stateless: No server-side session storage needed
- Scalable: Works across multiple servers
- Secure: Signed tokens prevent tampering

---

### **2. Price Scraping Mechanism**

**Technologies**: Axios (HTTP), Cheerio (HTML parsing)

**Implementation** (`backend/utils/priceScraper.js`):
```javascript
Flow:
1. Axios fetches HTML from product URL
2. Cheerio parses HTML into queryable DOM
3. Multiple CSS selectors tried (sites change structure)
4. Extract price text and product name
5. Clean and parse price to number
6. Return { price, name } object
```

**Why Axios + Cheerio?**
- **Axios**: Fast HTTP client, Promise-based, timeout support
- **Cheerio**: jQuery-like syntax, fast HTML parsing, no browser overhead
- **Alternative**: Puppeteer (heavier, needed for JavaScript-heavy sites)

**Challenges**:
- Anti-bot detection (uses User-Agent headers)
- Changing CSS selectors (multiple fallbacks)
- Rate limiting (2-second delays between requests)

---

### **3. Cron Job Scheduling**

**Technology**: node-cron

**Implementation** (`backend/jobs/priceUpdateJob.js`):
```javascript
Cron Expression: "0 9 * * *"
│ │ │ │ │
│ │ │ │ └─ Day of week (0-7)
│ │ │ └─── Month (1-12)
│ │ └───── Day of month (1-31)
│ └─────── Hour (0-23)
└───────── Minute (0-59)

"0 9 * * *" = Every day at 9:00 AM
```

**Process**:
```
1. Fetch all products from MongoDB
2. For each product:
   - Scrape current price
   - Compare with stored price
   - If changed: Add to priceHistory
   - If dropped below threshold:
     → Get user email
     → Send email alert
     → Create alert record
3. Update lastChecked timestamp
```

**Why node-cron?**
- Lightweight, no external dependencies
- Cron syntax (familiar to sysadmins)
- Built-in timezone support

---

### **4. Email Notification System**

**Technology**: Nodemailer

**Implementation** (`backend/utils/emailService.js`):
```javascript
Transport: Gmail SMTP
Authentication: OAuth2 App Password
Template: HTML with inline CSS
```

**Email Trigger Conditions**:
```javascript
if (newPrice < oldPrice && newPrice <= product.target) {
  // Send email
}
```

**Why Nodemailer?**
- Most popular Node.js email library
- Supports all major SMTP providers
- HTML template support
- Attachment capabilities

---

### **5. Database Schema Design**

**Technology**: MongoDB + Mongoose

#### **User Schema**
```javascript
{
  name: String,
  email: { type: String, unique: true, lowercase: true },
  password: String  // Hashed with bcrypt
}
```

#### **Product Schema**
```javascript
{
  name: String,
  url: String,
  platform: String,  // "amazon", "flipkart"
  price: Number,
  currentPrice: Number,
  target: Number,    // User's threshold price
  userId: ObjectId,  // Reference to User
  priceHistory: [
    {
      price: Number,
      date: Date
    }
  ],
  lastChecked: Date,
  createdAt: Date
}
```

#### **Alert Schema**
```javascript
{
  message: String,
  createdAt: Date
}
```

**Why MongoDB?**
- Flexible schema (priceHistory as embedded array)
- JSON-like documents (matches JavaScript objects)
- Easy to scale horizontally
- Good for time-series data (price history)

---

### **6. Frontend Routing**

**Technology**: React Router v6

**Route Structure**:
```javascript
/                  → Landing Page (public)
/login            → Login Page (public)
/register         → Register Page (public)
/dashboard        → Dashboard (protected)
/add-product      → Add Product (protected)
/alerts           → Alerts (protected)
```

**Protected Routes Implementation**:
```javascript
<Route element={<ProtectedRoute />}>
  <Route path="/dashboard" element={<Dashboard />} />
</Route>
```

**Why React Router?**
- SPA navigation without page reloads
- Declarative routing
- Protected route patterns
- URL parameter support

---

### **7. Price History Visualization**

**Technology**: Chart.js + react-chartjs-2

**Implementation**:
```javascript
Chart Type: Line Chart
X-axis: Dates
Y-axis: Prices (₹)
Features:
  - Tension: 0.3 (curved lines)
  - Fill: true (area under line)
  - Point radius: 5
  - Tooltips on hover
```

**Why Chart.js?**
- Lightweight and fast
- Responsive by default
- Easy customization
- React integration available

---

## 📡 API Documentation

### **Authentication Endpoints**

#### POST `/api/auth/register`
Register a new user.
```json
Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "message": "User registered successfully"
}

Response (400):
{
  "message": "User already exists"
}
```

#### POST `/api/auth/login`
Login user and get JWT token.
```json
Request:
{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

Response (400):
{
  "message": "User not found" | "Invalid credentials"
}
```

---

### **Product Endpoints**

#### POST `/api/products/`
Add a product to track (requires authentication).
```json
Headers:
{
  "Authorization": "Bearer <token>"
}

Request:
{
  "url": "https://www.amazon.in/iPhone-15-Pro-Max/dp/...",
  "target": 150000
}

Response (200):
{
  "_id": "...",
  "name": "Apple iPhone 15 Pro Max",
  "url": "...",
  "platform": "amazon",
  "price": 165000,
  "currentPrice": 165000,
  "target": 150000,
  "userId": "...",
  "priceHistory": [
    { "price": 165000, "date": "2026-01-19" }
  ]
}
```

#### GET `/api/products/`
Get all products for authenticated user.
```json
Headers:
{
  "Authorization": "Bearer <token>"
}

Response (200):
[
  {
    "_id": "...",
    "name": "Product Name",
    "url": "...",
    "currentPrice": 15000,
    "target": 14000
  }
]
```

#### DELETE `/api/products/:id`
Delete a product.
```json
Headers:
{
  "Authorization": "Bearer <token>"
}

Response (200):
{
  "message": "Product deleted"
}
```

#### GET `/api/products/price-history/:id`
Get price history for a product.
```json
Headers:
{
  "Authorization": "Bearer <token>"
}

Response (200):
[
  { "date": "19/01/2026", "price": 165000 },
  { "date": "18/01/2026", "price": 168000 }
]
```

#### POST `/api/products/update-prices`
Manually trigger price update for all products.
```json
Headers:
{
  "Authorization": "Bearer <token>"
}

Response (200):
{
  "message": "Price update triggered successfully"
}
```

#### POST `/api/products/update-price/:id`
Manually update single product price.
```json
Headers:
{
  "Authorization": "Bearer <token>"
}

Response (200):
{ ...updated product data... }
```

---

### **Alert Endpoints**

#### GET `/api/alerts/`
Get all alerts.
```json
Response (200):
[
  {
    "_id": "...",
    "message": "Price drop alert: iPhone is now ₹145,000",
    "createdAt": "2026-01-19T09:00:00.000Z"
  }
]
```

---

## 🚀 Setup Instructions

### **Prerequisites**
- Node.js (v18+)
- MongoDB (v6+)
- Gmail account (for email alerts)

### **1. Clone Repository**
```bash
git clone <repository-url>
cd ecommerce-price-tracker
```

### **2. Backend Setup**
```bash
cd backend
npm install

# Create .env file
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Start MongoDB (if not running)
mongod

# Start backend
npm start
```

### **3. Frontend Setup**
```bash
cd frontend
npm install
npm start
```

### **4. Access Application**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

---

## 🔮 Future Enhancements

### **1. Advanced Features**
- [ ] Multi-currency support
- [ ] Price prediction using ML
- [ ] Browser extension for quick tracking
- [ ] Mobile app (React Native)
- [ ] Wishlist sharing
- [ ] Price comparison across platforms

### **2. Technical Improvements**
- [ ] Use Puppeteer for better scraping
- [ ] Implement Redis caching
- [ ] Add rate limiting
- [ ] Use AWS S3 for product images
- [ ] Implement WebSockets for real-time updates
- [ ] Add comprehensive testing (Jest, Cypress)

### **3. User Experience**
- [ ] Dark mode
- [ ] Email/SMS notification preferences
- [ ] Custom alert frequencies
- [ ] Price drop predictions
- [ ] Product recommendations

### **4. Production Readiness**
- [ ] Docker containerization
- [ ] CI/CD pipeline
- [ ] Load balancing
- [ ] Database replication
- [ ] Error tracking (Sentry)
- [ ] Analytics (Google Analytics)

---

## 📊 Technology Decision Summary

| Decision | Technology | Reason |
|----------|-----------|--------|
| **Frontend Framework** | React.js | Component reusability, virtual DOM, large ecosystem |
| **Backend Framework** | Express.js | Lightweight, flexible, middleware support |
| **Database** | MongoDB | Document flexibility, embedded arrays, JSON-like |
| **Authentication** | JWT | Stateless, scalable, secure |
| **Password Hashing** | bcryptjs | Industry standard, salt generation |
| **Web Scraping** | Axios + Cheerio | Fast, lightweight, no browser needed |
| **Email Service** | Nodemailer | SMTP support, HTML templates |
| **Task Scheduling** | node-cron | Lightweight, cron syntax |
| **Charts** | Chart.js | Lightweight, responsive, easy to use |
| **HTTP Client** | Axios | Promise-based, interceptors, timeout support |

---

## 📝 License
This project is for educational purposes.

## 👥 Contributors
Developed as a full-stack e-commerce price tracking solution.

---

**Last Updated**: January 19, 2026
