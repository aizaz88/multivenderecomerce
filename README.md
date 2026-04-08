# 🛒 Multi-Vendor E-Commerce Platform
### A Full-Stack Marketplace Case Study

> **Live Demo:** [multivenderecomerce.vercel.app](https://multivenderecomerce.vercel.app)  
> **Repository:** [github.com/aizaz88/multivenderecomerce](https://github.com/aizaz88/multivenderecomerce)  
> **Stack:** MERN (MongoDB · Express.js · React.js · Node.js) + Socket.io  
> **Roles:** Customer · Seller · Administrator

---

## 📋 Table of Contents

1. [Project Overview & Goals](#1-project-overview--goals)
2. [SDLC Breakdown](#2-sdlc-breakdown)
3. [System Architecture](#3-system-architecture)
4. [Technology Stack](#4-technology-stack)
5. [Database Design](#5-database-design)
6. [Key Features by Role](#6-key-features-by-role)
7. [REST API Reference](#7-rest-api-reference)
8. [Authentication & JWT Flow](#8-authentication--jwt-flow)
9. [Role-Based Access Control (RBAC)](#9-role-based-access-control-rbac)
10. [Real-Time Communication (Socket.io)](#10-real-time-communication-socketio)
11. [Application Flow Diagrams](#11-application-flow-diagrams)
12. [Challenges & Solutions](#12-challenges--solutions)
13. [Setup & Installation](#13-setup--installation)
14. [Environment Variables](#14-environment-variables)
15. [Deployment Architecture](#15-deployment-architecture)

---

## 1. Project Overview & Goals

### 📌 Vision Statement

The **Multi-Vendor E-Commerce Platform** is a comprehensive marketplace solution that connects three distinct user personas — **Customers**, **Sellers**, and **Administrators** — within a single, cohesive digital ecosystem. The platform enables multiple sellers to operate independent shops under a unified marketplace, comparable to Amazon or Etsy in architectural philosophy.

---

### 🎯 Business Goals

| Goal | Description |
|------|-------------|
| **G-01** | Enable multiple sellers to independently create and manage digital storefronts |
| **G-02** | Provide customers with a unified marketplace experience across all seller shops |
| **G-03** | Give administrators full platform oversight, user management, and analytics |
| **G-04** | Integrate secure, real-time communication between buyers and sellers |
| **G-05** | Support promotional events and discount coupon campaigns |
| **G-06** | Automate transactional email notifications throughout the order lifecycle |
| **G-07** | Deliver a secure, stateless authentication system with role-based authorization |
| **G-08** | Ensure scalability through a decoupled 3-service architecture |

---

### 🧩 Functional Requirements Summary

```
FR-01  Users can register as Customer or Seller
FR-02  Sellers can create/manage shops with product catalogs
FR-03  Customers can browse, search, filter, and purchase products
FR-04  Platform supports promotional events and coupon codes
FR-05  Order lifecycle: Cart → Checkout → Payment → Processing → Delivered
FR-06  Real-time chat between Customer ↔ Seller via Socket.io
FR-07  Admin can manage users, shops, orders, and platform events
FR-08  Email notifications triggered on account creation, orders, and updates
FR-09  Secure payment processing via Stripe integration
FR-10  Image upload and management for products and shops
```

---

## 2. SDLC Breakdown

```
┌─────────────────────────────────────────────────────────────────┐
│                     S D L C   P H A S E S                       │
├──────────────┬──────────────────────────────────────────────────┤
│  Phase       │  Activities                                      │
├──────────────┼──────────────────────────────────────────────────┤
│ Planning     │ Identify stakeholders (Customer/Seller/Admin)    │
│              │ Define marketplace scope & 3-service topology    │
│              │ Choose MERN stack + Socket.io for real-time      │
├──────────────┼──────────────────────────────────────────────────┤
│ Requirements │ Role-based permission matrix (10 FRs defined)    │
│ Analysis     │ Database entity identification (8 core models)   │
│              │ API contract design per user role                │
├──────────────┼──────────────────────────────────────────────────┤
│ System       │ 3-tier architecture: Client / Backend / Socket   │
│ Design       │ MongoDB schema design with references            │
│              │ JWT dual-token strategy (User + Shop tokens)     │
│              │ REST API structure (resource-based routing)      │
├──────────────┼──────────────────────────────────────────────────┤
│ Implementation│ Backend: Node.js + Express REST API            │
│              │ Frontend: React + Redux state management         │
│              │ Socket: Socket.io server (separate process)      │
│              │ Cloudinary for media storage                     │
├──────────────┼──────────────────────────────────────────────────┤
│ Testing      │ Manual API testing via Postman                   │
│              │ Role-based endpoint access verification          │
│              │ Real-time event emission testing                 │
├──────────────┼──────────────────────────────────────────────────┤
│ Deployment   │ Frontend → Vercel                               │
│              │ Backend → Cloud hosting (Node.js server)        │
│              │ Socket → Separate socket service deployment      │
│              │ MongoDB Atlas (cloud database)                   │
└──────────────┴──────────────────────────────────────────────────┘
```

---

## 3. System Architecture

### 3.1 High-Level Architecture Diagram

```
╔══════════════════════════════════════════════════════════════════╗
║                    CLIENT TIER (React.js)                        ║
║  ┌─────────────┐  ┌────────────────┐  ┌─────────────────────┐   ║
║  │  Customer   │  │  Seller Portal │  │   Admin Dashboard   │   ║
║  │   View      │  │  (Shop Mgmt)   │  │  (Platform Control) │   ║
║  └──────┬──────┘  └───────┬────────┘  └──────────┬──────────┘   ║
║         │                  │                       │              ║
║         └──────────────────┼───────────────────────┘             ║
║                            │ Redux State Management               ║
╚════════════════════════════╪═════════════════════════════════════╝
                             │ HTTPS REST API Calls
                    ┌────────┴────────┐
                    │                 │
          ┌─────────▼──────┐  ┌──────▼──────────┐
          │  BACKEND TIER  │  │  SOCKET.IO TIER  │
          │  (Express.js / │  │  (Real-Time      │
          │   Node.js)     │  │   Messaging      │
          │                │  │   Server)        │
          │  ┌──────────┐  │  │                  │
          │  │ JWT Auth │  │  │  Events:         │
          │  │Middleware│  │  │  - newMessage    │
          │  └──────────┘  │  │  - getMessages   │
          │  ┌──────────┐  │  │  - sendMessage   │
          │  │ RBAC     │  │  │  - updateLastMsg │
          │  │ Guards   │  │  └────────┬─────────┘
          │  └──────────┘  │           │
          │  ┌──────────┐  │           │
          │  │  Routes  │  │           │
          │  │ /api/v2/ │  │           │
          │  └──────────┘  │           │
          └────────┬───────┘           │
                   │                   │
╔═════════════════╪═══════════════════╪═════════════════════════════╗
║           DATA TIER (MongoDB Atlas)  │                            ║
║  ┌──────────┐ ┌────────┐ ┌────────┐ ┌──────────┐ ┌───────────┐  ║
║  │  Users   │ │ Shops  │ │Products│ │  Orders  │ │Conversations│ ║
║  └──────────┘ └────────┘ └────────┘ └──────────┘ └───────────┘  ║
║  ┌──────────┐ ┌────────┐ ┌────────┐                              ║
║  │  Events  │ │Coupons │ │Messages│                              ║
║  └──────────┘ └────────┘ └────────┘                              ║
╚══════════════════════════════════════════════════════════════════╝
                         ┌────────┐
              External:  │Cloudinary│ (Image Storage)
                         └────────┘
                         ┌────────┐
                         │ Stripe │ (Payment Gateway)
                         └────────┘
                         ┌────────┐
                         │Nodemailer│ (Email / SMTP)
                         └────────┘
```

---

### 3.2 Service Communication Map

```
┌──────────────────────────────────────────────────┐
│               Service Topology                   │
│                                                  │
│  [React Client] ──REST──► [Express Backend :8000]│
│       │                           │              │
│       │                      [MongoDB Atlas]     │
│       │                           │              │
│       └──WebSocket──► [Socket.io Server :4000]   │
│                                                  │
│  Deployed separately:                            │
│  • Client   → Vercel CDN                         │
│  • Backend  → Node.js Cloud Host                 │
│  • Socket   → Socket.io Cloud Host               │
│  • Database → MongoDB Atlas Cluster              │
└──────────────────────────────────────────────────┘
```

---

## 4. Technology Stack

### 4.1 Full Stack Table

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React.js | Component-based SPA UI |
| **Frontend State** | Redux Toolkit | Global client-side state management |
| **Frontend Routing** | React Router v6 | Client-side navigation |
| **Styling** | Tailwind CSS / CSS Modules | Responsive UI styling |
| **Backend Runtime** | Node.js | Server-side JavaScript runtime |
| **Backend Framework** | Express.js | RESTful API framework |
| **Real-Time Layer** | Socket.io | Bidirectional WebSocket communication |
| **Database** | MongoDB Atlas | NoSQL document database |
| **ODM** | Mongoose | MongoDB object modeling for Node |
| **Authentication** | JWT (jsonwebtoken) | Stateless token-based auth |
| **Password Hashing** | bcryptjs | Secure password encryption |
| **File Upload** | Multer | Multipart form data handling |
| **Cloud Storage** | Cloudinary | Image/media cloud storage |
| **Email** | Nodemailer | SMTP transactional email |
| **Payments** | Stripe | Secure payment processing |
| **Environment Config** | dotenv | Environment variable management |
| **Cookie Handling** | cookie-parser | HTTP cookie middleware |
| **CORS** | cors | Cross-origin request handling |
| **Deployment (FE)** | Vercel | Frontend CDN & hosting |
| **Deployment (BE)** | Node.js Cloud Host | Backend API server hosting |
| **Dev Tool** | Postman | REST API testing |
| **Version Control** | Git + GitHub | Source control |

---

## 5. Database Design

### 5.1 Entity Relationship Overview

```
┌──────────────────────────────────────────────────────────────────────┐
│                    DATABASE ENTITY DIAGRAM                           │
│                                                                      │
│  ┌─────────────┐         ┌──────────────┐        ┌──────────────┐   │
│  │    USER     │         │    SHOP      │        │   PRODUCT    │   │
│  │─────────────│1──owns──►│──────────────│1──has─►│──────────────│   │
│  │ _id         │    *    │ _id          │   *    │ _id          │   │
│  │ name        │         │ name         │        │ name         │   │
│  │ email       │         │ description  │        │ description  │   │
│  │ password    │         │ address      │        │ category     │   │
│  │ role        │         │ phoneNumber  │        │ tags         │   │
│  │ avatar      │         │ zipCode      │        │ originalPrice│   │
│  │ addresses[] │         │ avatar       │        │ discountPrice│   │
│  │ createdAt   │         │ ratings      │        │ stock        │   │
│  └──────┬──────┘         │ reviews[]   │        │ images[]     │   │
│         │                │ transactions │        │ sold_out     │   │
│         │                │ withdrawAmount│       │ shopId (ref) │   │
│         │                │ availableBalance│     │ shop (ref)   │   │
│         │                │ createdAt    │        │ reviews[]    │   │
│         │                └──────────────┘        │ ratings      │   │
│         │                                        │ createdAt    │   │
│         │                                        └──────┬───────┘   │
│         │                                               │           │
│  ┌──────▼──────┐         ┌──────────────┐        ┌──────▼───────┐   │
│  │   ORDER     │         │    EVENT     │        │   COUPON     │   │
│  │─────────────│         │──────────────│        │──────────────│   │
│  │ _id         │         │ _id          │        │ _id          │   │
│  │ cart[]      │         │ name         │        │ name         │   │
│  │ shippingAddr│         │ description  │        │ value        │   │
│  │ user (ref)  │         │ category     │        │ minAmount    │   │
│  │ totalPrice  │         │ startDate    │        │ maxAmount    │   │
│  │ status      │         │ endDate      │        │ selectedProd │   │
│  │ paymentInfo │         │ status       │        │ shopId (ref) │   │
│  │ paidAt      │         │ images[]     │        │ createdAt    │   │
│  │ deliveredAt │         │ discountPrice│        └──────────────┘   │
│  │ createdAt   │         │ shopId (ref) │                           │
│  └──────┬──────┘         │ shop (ref)   │        ┌──────────────┐   │
│         │                └──────────────┘        │CONVERSATION  │   │
│         │                                        │──────────────│   │
│  ┌──────▼──────┐                                 │ _id          │   │
│  │   REVIEW    │                                 │ members[]    │   │
│  │─────────────│                                 │ lastMessage  │   │
│  │ _id         │                                 │ lastMessageId│   │
│  │ user (ref)  │                                 │ createdAt    │   │
│  │ rating      │                                 └──────┬───────┘   │
│  │ comment     │                                        │           │
│  │ productId   │                                 ┌──────▼───────┐   │
│  │ createdAt   │                                 │   MESSAGE    │   │
│  └─────────────┘                                 │──────────────│   │
│                                                  │ _id          │   │
│                                                  │ conversationId│  │
│                                                  │ text         │   │
│                                                  │ sender       │   │
│                                                  │ images[]     │   │
│                                                  │ createdAt    │   │
│                                                  └──────────────┘   │
└──────────────────────────────────────────────────────────────────────┘
```

### 5.2 Core Schema Definitions

#### User Schema
```javascript
{
  name:        String  (required),
  email:       String  (required, unique),
  password:    String  (required, hashed via bcrypt),
  phoneNumber: Number,
  addresses:   [{ country, state, address1, address2, zipCode, addressType }],
  role:        String  (default: "user"),  // "user" | "admin"
  avatar:      { public_id, url },
  createdAt:   Date    (default: Date.now)
}
```

#### Shop Schema
```javascript
{
  name:             String  (required),
  email:            String  (required, unique),
  password:         String  (required, hashed),
  description:      String,
  address:          String  (required),
  phoneNumber:      Number  (required),
  role:             String  (default: "Seller"),
  avatar:           { public_id, url },
  zipCode:          Number  (required),
  withdrawMethod:   Object,
  availableBalance: Number  (default: 0),
  transactions:     [{ amount, status, createdAt, updatedAt }],
  createdAt:        Date
}
```

#### Product Schema
```javascript
{
  name:          String  (required),
  description:   String  (required),
  category:      String  (required),
  tags:          String,
  originalPrice: Number,
  discountPrice: Number  (required),
  stock:         Number  (required),
  images:        [{ public_id, url }],
  reviews:       [{ user, rating, comment, productId, createdAt }],
  ratings:       Number  (default: 0),
  shopId:        String  (required),
  shop:          ref → Shop,
  sold_out:      Number  (default: 0),
  createdAt:     Date
}
```

#### Order Schema
```javascript
{
  cart:        [{ product details with quantity }],
  shippingAddress: { address, city, country, zip },
  user:        ref → User,
  totalPrice:  Number,
  status:      String  (default: "Processing"),
  // States: Processing → Transferred to delivery partner →
  //         Shipping → Received → On the way → Delivered
  paymentInfo: { id, status, type },
  paidAt:      Date,
  deliveredAt: Date,
  createdAt:   Date
}
```

---

## 6. Key Features by Role

### 👤 Customer Features

| Feature | Description |
|---------|-------------|
| Registration & Login | Email/password auth with JWT cookie |
| Profile Management | Update avatar, personal info, addresses |
| Browse Products | View all products across all shops |
| Search & Filter | Filter by category, price range, keywords |
| Product Reviews | Submit ratings and text reviews |
| Wishlist | Save products to wishlist |
| Shopping Cart | Add/remove items, adjust quantities |
| Checkout | Enter shipping address, apply coupons |
| Stripe Payment | Secure card payment via Stripe |
| Order Tracking | Real-time order status updates |
| Order History | View all past orders |
| Messaging | Real-time chat with sellers |
| Refund Requests | Submit refund on delivered orders |
| Browse Events | View promotional events from shops |

### 🏪 Seller Features

| Feature | Description |
|---------|-------------|
| Shop Registration | Create branded storefront with logo |
| Shop Profile | Manage shop info, avatar, address |
| Product CRUD | Create, edit, delete products with images |
| Event Management | Create time-limited promotional events |
| Coupon Codes | Generate discount codes for products |
| Order Management | View and process incoming orders |
| Order Status Update | Update order through delivery lifecycle |
| Revenue Dashboard | View earnings, balance, transactions |
| Withdrawal Requests | Request payout of available balance |
| Customer Messaging | Real-time chat with buyers |
| Reviews Monitoring | View customer product reviews |

### 🛡️ Admin Features

| Feature | Description |
|---------|-------------|
| User Management | View all users, delete accounts |
| Seller Management | View all sellers, delete shops |
| Product Oversight | View all products across platform |
| Order Monitoring | View all orders, track status |
| Event Moderation | Review and manage all events |
| Coupon Oversight | Platform-wide coupon visibility |
| Withdrawal Processing | Approve/reject seller withdrawal requests |
| Platform Statistics | Revenue, user counts, order totals |

---

## 7. REST API Reference

### Base URL: `/api/v2`

---

### 7.1 Authentication — Users (`/user`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/user/create-user` | Public | Register new customer account |
| `GET` | `/user/activation/:token` | Public | Activate account via email token |
| `POST` | `/user/login-user` | Public | Login and receive JWT cookie |
| `GET` | `/user/getuser` | User | Get current authenticated user |
| `GET` | `/user/logout` | User | Logout and clear cookie |
| `PUT` | `/user/update-user-info` | User | Update name, email, phone |
| `PUT` | `/user/update-avatar` | User | Upload and update profile avatar |
| `PUT` | `/user/update-user-password` | User | Change password (verify old first) |
| `PUT` | `/user/update-user-addresses` | User | Add/update delivery addresses |
| `DELETE` | `/user/delete-user-address/:id` | User | Remove saved address |
| `GET` | `/user/user-info/:id` | Public | Get public profile of any user |
| `GET` | `/user/admin-all-users` | Admin | List all platform users |
| `DELETE` | `/user/delete-user/:id` | Admin | Delete user by ID |

---

### 7.2 Authentication — Shops (`/shop`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/shop/create-shop` | Public | Register new seller/shop |
| `GET` | `/shop/activation/:token` | Public | Activate shop via email token |
| `POST` | `/shop/login-shop` | Public | Seller login with JWT cookie |
| `GET` | `/shop/getSeller` | Seller | Get current authenticated seller |
| `GET` | `/shop/logout` | Seller | Logout seller session |
| `GET` | `/shop/get-shop-info/:id` | Public | Get shop public profile |
| `PUT` | `/shop/update-shop-avatar` | Seller | Update shop logo/avatar |
| `PUT` | `/shop/update-seller-info` | Seller | Update shop details |
| `GET` | `/shop/admin-all-sellers` | Admin | List all registered shops |
| `DELETE` | `/shop/delete-seller/:id` | Admin | Remove shop from platform |
| `PUT` | `/shop/update-payment-methods` | Seller | Set withdrawal bank details |
| `DELETE` | `/shop/delete-withdraw-method` | Seller | Remove withdrawal method |

---

### 7.3 Products (`/product`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/product/create-product` | Seller | Create new product listing |
| `GET` | `/product/get-all-products-shop/:id` | Public | Get all products for a shop |
| `DELETE` | `/product/delete-shop-product/:id` | Seller | Delete product by ID |
| `GET` | `/product/get-all-products` | Public | Get all platform products |
| `PUT` | `/product/create-new-review` | User | Submit product review/rating |
| `GET` | `/product/admin-all-products` | Admin | Admin: all products listing |

---

### 7.4 Orders (`/order`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/order/create-order` | User | Place a new order from cart |
| `GET` | `/order/get-all-orders/:userId` | User | Get all orders for current user |
| `GET` | `/order/get-seller-all-orders/:shopId` | Seller | Get all orders for a shop |
| `PUT` | `/order/update-order-status/:id` | Seller | Update order delivery status |
| `PUT` | `/order/order-refund/:id` | User | Request order refund |
| `PUT` | `/order/order-refund-success/:id` | Seller | Approve/deny refund request |
| `GET` | `/order/admin-all-orders` | Admin | Admin: view all platform orders |

---

### 7.5 Events (`/event`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/event/create-event` | Seller | Create promotional event |
| `GET` | `/event/get-all-events` | Public | Get all active platform events |
| `GET` | `/event/get-all-events-shop/:id` | Public | Get events for specific shop |
| `DELETE` | `/event/delete-shop-event/:id` | Seller | Delete event |
| `GET` | `/event/admin-all-events` | Admin | Admin: all events listing |

---

### 7.6 Coupons (`/coupon`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/coupon/create-coupon-code` | Seller | Create discount coupon |
| `GET` | `/coupon/get-coupon/:name` | User | Validate coupon by name |
| `GET` | `/coupon/get-all-coupon-shop/:id` | Seller | List shop's all coupons |
| `DELETE` | `/coupon/delete-coupon/:id` | Seller | Delete coupon code |

---

### 7.7 Payment (`/payment`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/payment/process` | User | Create Stripe payment intent |
| `GET` | `/payment/stripeapikey` | User | Get Stripe publishable key |

---

### 7.8 Withdrawals (`/withdraw`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/withdraw/create-withdraw-request` | Seller | Submit withdrawal request |
| `GET` | `/withdraw/get-all-withdraw-request` | Admin | Admin: view all withdrawal requests |
| `PUT` | `/withdraw/update-withdraw-request/:id` | Admin | Approve or reject withdrawal |

---

### 7.9 Conversations & Messages (`/conversation`, `/message`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/conversation/create-new-conversation` | User/Seller | Start a conversation |
| `GET` | `/conversation/get-all-conversation-seller/:id` | Seller | Get seller's conversations |
| `GET` | `/conversation/get-all-conversation-user/:id` | User | Get user's conversations |
| `PUT` | `/conversation/update-last-message/:id` | User/Seller | Update last message in thread |
| `POST` | `/message/create-new-message` | User/Seller | Send a new message |
| `GET` | `/message/get-all-messages/:id` | User/Seller | Retrieve conversation messages |

---

## 8. Authentication & JWT Flow

### 8.1 Strategy Overview

This platform uses **two separate JWT token flows** — one for regular Users and one for Sellers (Shops). This design decision allows role isolation at the token level and prevents cross-contamination of session contexts.

```
┌─────────────────────────────────────────────────────────────────┐
│                    JWT AUTHENTICATION FLOW                       │
│                                                                  │
│  CLIENT                   BACKEND                    MONGODB     │
│    │                         │                          │        │
│    │── POST /login ─────────►│                          │        │
│    │   { email, password }   │── findOne(email) ───────►│        │
│    │                         │◄── user document ─────── │        │
│    │                         │                          │        │
│    │                         │── bcrypt.compare()       │        │
│    │                         │   (password verify)      │        │
│    │                         │                          │        │
│    │                         │── jwt.sign(payload,      │        │
│    │                         │   secret, { expiresIn }) │        │
│    │                         │                          │        │
│    │◄── Set-Cookie: token ───│                          │        │
│    │    httpOnly: true        │                          │        │
│    │    secure: true (prod)   │                          │        │
│    │    sameSite: none        │                          │        │
│    │                         │                          │        │
│    │── Protected Request ────►│                          │        │
│    │   Cookie: token=...      │── isAuthenticated()      │        │
│    │                         │   jwt.verify(token)      │        │
│    │                         │── findById(decoded.id) ──►│        │
│    │                         │◄── user doc ─────────────│        │
│    │                         │── req.user = user        │        │
│    │◄── Protected Response ──│                          │        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### 8.2 Token Configuration

```javascript
// User Token
sendToken(user, 201, res)
// Creates: { id: user._id } → signed with JWT_SECRET_KEY
// Cookie name: "token"
// Expiry: JWT_EXPIRES days

// Shop/Seller Token
sendShopToken(seller, 201, res)
// Creates: { id: seller._id } → signed with JWT_SECRET_KEY
// Cookie name: "seller_token"
// Expiry: JWT_EXPIRES days
```

### 8.3 Middleware Guards

```javascript
// isAuthenticated  — validates "token" cookie → attaches req.user
// isSeller        — validates "seller_token" cookie → attaches req.seller
// isAdmin         — checks req.user.role === "admin"
```

---

## 9. Role-Based Access Control (RBAC)

### 9.1 Permission Matrix

```
┌─────────────────────────────────────────────────────────────────────┐
│                    RBAC PERMISSION MATRIX                           │
├────────────────────────────┬──────────┬────────┬────────────────────┤
│  Resource / Action         │ Customer │ Seller │ Admin              │
├────────────────────────────┼──────────┼────────┼────────────────────┤
│ Browse Products            │    ✅    │   ✅   │   ✅              │
│ Purchase Products          │    ✅    │   ❌   │   ❌              │
│ Write Reviews              │    ✅    │   ❌   │   ❌              │
│ Manage Own Orders          │    ✅    │   ❌   │   ❌              │
│ Create/Edit Products       │    ❌    │   ✅   │   ❌              │
│ Create Coupons             │    ❌    │   ✅   │   ❌              │
│ Create Events              │    ❌    │   ✅   │   ❌              │
│ Process Orders             │    ❌    │   ✅   │   ❌              │
│ View Shop Analytics        │    ❌    │   ✅   │   ✅              │
│ Request Withdrawal         │    ❌    │   ✅   │   ❌              │
│ Manage All Users           │    ❌    │   ❌   │   ✅              │
│ Delete Any Shop            │    ❌    │   ❌   │   ✅              │
│ Approve Withdrawals        │    ❌    │   ❌   │   ✅              │
│ View All Platform Orders   │    ❌    │   ❌   │   ✅              │
│ Messaging (Chat)           │    ✅    │   ✅   │   ❌              │
└────────────────────────────┴──────────┴────────┴────────────────────┘
```

### 9.2 Guard Implementation Chain

```
Request
  ↓
isAuthenticated / isSeller  ← verify JWT from httpOnly cookie
  ↓                            decode → fetch user/seller from DB
isAdmin (if needed)         ← check role field on user document
  ↓
Route Handler               ← access req.user / req.seller
```

---

## 10. Real-Time Communication (Socket.io)

### 10.1 Socket Architecture

The platform runs a **separate Socket.io server** (in the `/socket` directory) to handle all real-time communication. This decoupled design allows the socket layer to scale independently from the REST API.

```
┌─────────────────────────────────────────────────────────────────┐
│               SOCKET.IO EVENT FLOW                               │
│                                                                  │
│  [Customer Browser]    [Socket Server :4000]   [Seller Browser]  │
│         │                      │                      │          │
│         │── connection ───────►│◄─────── connection ──│          │
│         │                      │                      │          │
│         │── addUser(userId) ──►│◄─ addUser(shopId) ───│          │
│         │                      │   (online users map) │          │
│         │                      │                      │          │
│         │── sendMessage ──────►│                      │          │
│         │  { senderId,         │── newMessage ───────►│          │
│         │    receiverId,       │  (emit to receiver)  │          │
│         │    text, images }    │                      │          │
│         │                      │                      │          │
│         │◄─ newMessage ────────│◄─── sendMessage ─────│          │
│         │  (emit to customer)  │                      │          │
│         │                      │                      │          │
│         │── disconnect ───────►│                      │          │
│         │                      │── update online list │          │
│         │                      │                      │          │
└─────────────────────────────────────────────────────────────────┘
```

### 10.2 Socket Events Reference

| Event | Direction | Payload | Purpose |
|-------|-----------|---------|---------|
| `addUser` | Client → Server | `userId` | Register user in online map |
| `getUsers` | Server → Client | `[users]` | Broadcast online users list |
| `sendMessage` | Client → Server | `{ senderId, receiverId, text, images }` | Send a chat message |
| `newMessage` | Server → Client | `message object` | Deliver message to receiver |
| `messageSeen` | Client → Server | `{ senderId, receiverId }` | Mark messages as seen |
| `updateLastMessage` | Client → Server | `{ lastMessage, lastMessageId }` | Update conversation preview |
| `disconnect` | Auto | — | Remove user from online map |

---

## 11. Application Flow Diagrams

### 11.1 Customer Order Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                     CUSTOMER ORDER FLOW                          │
│                                                                  │
│  Browse Products ──► Add to Cart ──► Apply Coupon (optional)     │
│          │                                   │                   │
│          ▼                                   ▼                   │
│   View Product Detail              Calculate Discounted Total    │
│   (Reviews, Rating,                          │                   │
│    Shop Info)                                ▼                   │
│                                    Enter Shipping Address        │
│                                              │                   │
│                                              ▼                   │
│                                    Stripe Payment Intent Created  │
│                                    (POST /payment/process)       │
│                                              │                   │
│                                    ┌─────────┴────────┐         │
│                                    │  Payment Success? │         │
│                                    └────┬────────┬─────┘         │
│                                         │Yes     │No            │
│                                         ▼        ▼             │
│                                   Order Created  Payment Error  │
│                                   (POST /order/  (show error)   │
│                                   create-order)                 │
│                                         │                       │
│                                         ▼                       │
│                                   Order Status: "Processing"    │
│                                         │                       │
│                                   Email Confirmation Sent       │
│                                         │                       │
│                                         ▼                       │
│                               Seller Updates Status:            │
│                               Processing → Shipped → Delivered  │
│                                         │                       │
│                                         ▼                       │
│                               Customer can Request Refund       │
│                               (on "Delivered" status only)      │
└──────────────────────────────────────────────────────────────────┘
```

### 11.2 Seller Onboarding & Shop Setup Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                   SELLER ONBOARDING FLOW                         │
│                                                                  │
│  POST /shop/create-shop                                          │
│  { name, email, password, address, phoneNumber, avatar }         │
│          │                                                        │
│          ▼                                                        │
│  Validation → Hash Password → Save to DB (unverified)           │
│          │                                                        │
│          ▼                                                        │
│  Generate Activation Token (JWT, 5 min expiry)                  │
│          │                                                        │
│          ▼                                                        │
│  Send Email → Activation Link                                    │
│  (Nodemailer → SMTP)                                            │
│          │                                                        │
│          ▼                                                        │
│  GET /shop/activation/:token                                     │
│  → Verify JWT → Create Shop in DB → Respond with seller_token   │
│          │                                                        │
│          ▼                                                        │
│  Seller Dashboard Unlocked:                                      │
│  • Create Products                                               │
│  • Launch Events                                                 │
│  • Create Coupons                                                │
│  • View Orders                                                   │
│  • Add Withdrawal Method → Request Payout                       │
└──────────────────────────────────────────────────────────────────┘
```

### 11.3 Admin Withdrawal Approval Flow

```
Seller Requests Withdrawal
        │
        ▼
POST /withdraw/create-withdraw-request
{ amount, shopId }
        │
        ▼
Deduct from shop.availableBalance
Create Withdrawal Document (status: "pending")
        │
        ▼
Admin Views GET /withdraw/get-all-withdraw-request
        │
        ▼
Admin PUT /withdraw/update-withdraw-request/:id
{ status: "succeed" }
        │
        ├── Update withdrawal.status = "succeed"
        ├── Add to shop.transactions[]
        └── Send email to seller confirming payment
```

---

## 12. Challenges & Solutions

### Challenge 1 — Dual Authentication System (User vs Seller)

**Problem:** The platform has two completely separate authentication identities — regular Users (customers) and Sellers (shop owners). A shared auth system would create security risks and role ambiguity.

**Solution:** Implemented **two separate JWT token flows** using distinct cookie names (`token` for users, `seller_token` for sellers). Each has its own middleware guard (`isAuthenticated` vs `isSeller`) and maps to separate MongoDB collections (`User` vs `Shop`). This guarantees clean session separation and prevents privilege escalation between contexts.

---

### Challenge 2 — Role-Based Access Control at Scale

**Problem:** Three user roles (Customer, Seller, Admin) need to access overlapping and exclusive API endpoints without complex conditional logic bleeding into every route handler.

**Solution:** Implemented a **middleware chain pattern** where guards are composed as Express middleware on each route. Routes are protected by stacking: `isAuthenticated → isAdmin` or `isSeller` before the route handler is ever reached. Role checks happen once, cleanly, in isolation.

---

### Challenge 3 — Real-Time Messaging Without Blocking the REST API

**Problem:** Integrating Socket.io directly into the Express server would tightly couple the REST API with WebSocket logic, making both harder to scale and maintain.

**Solution:** Extracted the Socket.io layer into a **completely separate Node.js process** (`/socket` directory with its own `package.json`). The socket server runs on a different port (4000) and the React client connects to both the REST server and socket server independently. This decoupling allows each service to be deployed, scaled, and updated without impacting the other.

---

### Challenge 4 — Order Status Management Across Parties

**Problem:** Orders pass through multiple lifecycle states and need to be visible/actionable by both the seller and the customer at appropriate stages.

**Solution:** Defined a strict linear state machine for orders:

```
Processing → Transferred to delivery partner →
Shipping → Received → On the way → Delivered
```

Sellers can only move forward through states. Customers can request refunds only after "Delivered" status. Refund requests trigger a separate seller-side approval flow. The Admin can see all orders platform-wide regardless of state.

---

### Challenge 5 — Secure Image Upload & Storage

**Problem:** Storing product/shop images directly on the server is unreliable (data loss on restarts, disk space limits, no CDN).

**Solution:** Integrated **Cloudinary** as the cloud media layer. Multer handles the initial multipart form data parsing on the backend, then the image buffer is uploaded to Cloudinary. Cloudinary returns a `public_id` and `url` pair which is stored in MongoDB. On update/delete, the old `public_id` is used to remove the previous asset from Cloudinary before uploading the new one.

---

### Challenge 6 — Transactional Email Reliability

**Problem:** Account activation, order confirmations, and withdrawal notifications all require triggered emails. A failed email on registration breaks the activation flow entirely.

**Solution:** Used **Nodemailer** with SMTP (Gmail/custom SMTP) and wrapped all email sends in try-catch blocks. Activation tokens are generated as short-lived JWTs (5 minutes) to prevent stale links while keeping the email-based verification flow secure. Order and withdrawal emails are sent asynchronously and do not block the HTTP response.

---

### Challenge 7 — Seller Financial Balance Tracking

**Problem:** Sellers need an accurate running balance that reflects completed order payouts minus withdrawal amounts, with a full transaction history.

**Solution:** The `Shop` model stores `availableBalance` (Number) and a `transactions` array. Every time an order reaches "Delivered" status, the seller's cut is added to `availableBalance`. Every approved withdrawal deducts from it and appends a transaction record. This provides a full audit trail without a separate ledger collection.

---

### Challenge 8 — CORS + httpOnly Cookie Communication Across Origins

**Problem:** The frontend (Vercel) and backend (different host) are on different origins. Cookies must be sent cross-origin for auth to work, but browser security blocks this by default.

**Solution:** Configured Express `cors` middleware with `{ origin: FRONTEND_URL, credentials: true }`. Cookies are set with `sameSite: "none"` and `secure: true` in production. The React client uses `axios` with `{ withCredentials: true }` on every request, allowing cookies to flow across the Vercel → backend domain boundary.

---

## 13. Setup & Installation

### Prerequisites

- Node.js v18+
- MongoDB Atlas account
- Cloudinary account
- Stripe account
- SMTP email credentials

### Step 1 — Clone Repository

```bash
git clone https://github.com/aizaz88/multivenderecomerce.git
cd multivenderecomerce
```

### Step 2 — Backend Setup

```bash
cd backend
npm install
# Create .env file (see Environment Variables section)
npm start        # or: node server.js
```

### Step 3 — Socket Server Setup

```bash
cd ../socket
npm install
# Create .env with PORT=4000
npm start
```

### Step 4 — Frontend Setup

```bash
cd ../client
npm install
# Create .env with REACT_APP_* variables
npm start        # Development server at localhost:3000
```

---

## 14. Environment Variables

### Backend `.env`

```env
PORT=8000
DB_URL=mongodb+srv://<user>:<password>@cluster.mongodb.net/multivendor

JWT_SECRET_KEY=your_super_secret_jwt_key
JWT_EXPIRES=7d
COOKIE_EXPIRE=7

# Cloudinary
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# SMTP Email
SMPT_HOST=smtp.gmail.com
SMPT_PORT=465
SMPT_SERVICE=gmail
SMPT_MAIL=your@gmail.com
SMPT_PASSWORD=your_app_password

# Stripe
STRIPE_API_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

ACTIVATION_SECRET=email_activation_secret

FRONTEND_URL=https://multivenderecomerce.vercel.app
```

### Socket `.env`

```env
PORT=4000
```

### Client `.env`

```env
REACT_APP_BACKEND_URL=https://your-backend-url.com
REACT_APP_SOCKET_URL=https://your-socket-url.com
REACT_APP_STRIPE_KEY=pk_test_...
```

---

## 15. Deployment Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                   PRODUCTION DEPLOYMENT                          │
│                                                                  │
│  ┌────────────────────┐        ┌─────────────────────────────┐  │
│  │     VERCEL CDN     │        │    NODE.JS CLOUD HOST        │  │
│  │                    │        │                              │  │
│  │  React SPA         │◄─CORS─►│  Express REST API (:8000)   │  │
│  │  (Static Build)    │        │  + Socket.io Server (:4000) │  │
│  └────────────────────┘        └─────────────┬───────────────┘  │
│                                              │                   │
│                                    ┌─────────▼──────────┐       │
│                                    │   MongoDB Atlas     │       │
│                                    │   (Cloud Cluster)   │       │
│                                    └────────────────────-┘       │
│                                                                  │
│  External Services:                                              │
│  • Cloudinary  → Image CDN & storage                            │
│  • Stripe      → PCI-compliant payment processing               │
│  • SMTP/Gmail  → Transactional email delivery                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 📊 Project Stats

| Metric | Value |
|--------|-------|
| Architecture | 3-tier (Client / API / Socket) |
| Total Services | 3 (React, Express, Socket.io) |
| User Roles | 3 (Customer, Seller, Admin) |
| Core API Modules | 9 (user, shop, product, order, event, coupon, payment, withdraw, message) |
| Database Models | 8 (User, Shop, Product, Order, Event, Coupon, Conversation, Message) |
| Order Lifecycle States | 6 |
| Real-time Events | 6 Socket.io event types |
| External Integrations | 3 (Cloudinary, Stripe, Nodemailer) |
| Language | JavaScript (99.4%) |
| Live Deploy | [multivenderecomerce.vercel.app](https://multivenderecomerce.vercel.app) |

---

## 🤝 Author

**Aizaz** — [@aizaz88](https://github.com/aizaz88)

---

*This README serves as a comprehensive SDLC case study for the Multi-Vendor E-Commerce Platform, covering system design, API architecture, database modeling, authentication strategy, real-time communication, and key engineering challenges.*
