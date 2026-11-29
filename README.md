# MarketGrid Commerce — Frontend & Integration Guide

Welcome to the **MarketGrid Commerce** responsive frontend. This application is designed to interface with the 5 Spring Boot microservices and Spring Cloud Gateway in the `HACKATHON` workspace.

---

## 🏗 Architecture & Backend Integration Overview

```
                      +-----------------------------+
                      |   MarketGrid Frontend       |
                      | (index.html / login / reg)  |
                      +--------------+--------------+
                                     |
                                     |  HTTP / REST (JWT Bearer Auth)
                                     v
                      +-----------------------------+
                      |   Spring Cloud Gateway      |
                      |   Port: 8080                |
                      +--------------+--------------+
                                     |
      +----------------+-------------+----------------+----------------+
      |                |                              |                |
      v                v                              v                v
+------------+   +------------+                 +------------+   +------------+
| marketgrid |   | marketgrid |                 | marketgrid |   | marketgrid |
| -user      |   | -vendor    |                 | -product   |   | -order     |
| Port: 8081 |   | Port: 8082 |                 | Port: 8083 |   | Port: 8084 |
+------------+   +------------+                 +------------+   +------------+
      ^                ^                              ^                ^
      +----------------+--------------+---------------+----------------+
                                      |
                                      v
                        +---------------------------+
                        |   Eureka Discovery Server |
                        |   Port: 8761              |
                        +---------------------------+
```

---

## 👑 Default Backend Credentials

The backend seeds a default Administrator in `UserApplication.java`. You can log in using:

| Role | Email | Password | Access Rights |
|---|---|---|---|
| **System Admin** | `raj@gmail.com` | `password` | **Full Admin Console:** Manage all vendors, delete vendors, edit/delete any product, inspect vendor products, monitor all platform orders, inspect Eureka discovery, test Gateway APIs |
| **Vendor** | `vendor@marketgrid.com` | `vendor123` | **Vendor Portal:** Register store profile, add new products, adjust stock, delete own listings |
| **Customer** | `customer@marketgrid.com` | `customer123` | **Storefront & Cart:** Browse products, search, filter, add to cart, checkout (places orders with stock reduction) |

*(Clicking the 1-click login buttons on `login.html` fills these automatically).*

---

## 🚀 Quick Run (Instant Browser Access)

### Method 1: Double-click Launcher
Simply double-click `start-frontend.bat` in this folder:
```
C:\Users\DELL\OneDrive\Desktop\HACKATHON\marketgrid-frontend\start-frontend.bat
```
Or open `index.html` directly in Chrome / Edge:
```
C:\Users\DELL\OneDrive\Desktop\HACKATHON\marketgrid-frontend\index.html
```

---

## 📄 Key Frontend Pages & Separate Authentication Views

Per the requirements, authentication pages are kept completely separate:

| File | Purpose | Features |
|---|---|---|
| [`index.html`](index.html) | **Main Storefront & Portal** | Public catalog, dynamic search & sort, shopping cart drawer, checkout, Customer order history, Vendor portal (listing CRUD & stock update), and Admin console. |
| [`login.html`](login.html) | **Dedicated Sign In Page** | Email and password login via Gateway `POST /users/login`, extracts JWT token & role, quick-fill demo account pills, and error handling. |
| [`register.html`](register.html) | **Dedicated Sign Up Page** | Full registration via Gateway `POST /users/signup` with role selector (Customer `USER` vs Vendor `VENDOR`) and password strength indicator. |

---

## 📡 API Gateway Route Mapping

All frontend requests target the API Gateway at `http://localhost:8080`:

| Gateway Route | Target Microservice | Allowed Roles / Auth | Description |
|---|---|---|---|
| `POST /users/signup` | `marketgrid-user` (:8081) | Public | Register customer or vendor |
| `POST /users/login` | `marketgrid-user` (:8081) | Public | Issue JWT token |
| `GET /users/by-email` | `marketgrid-user` (:8081) | Authenticated | Fetch user entity |
| `GET /products` | `marketgrid-product` (:8083) | Public | Fetch all products for storefront |
| `GET /products/{id}` | `marketgrid-product` (:8083) | Public | Product details |
| `POST /products` | `marketgrid-product` (:8083) | `VENDOR` | Vendor publishes new product |
| `PUT /products/{id}` | `marketgrid-product` (:8083) | `VENDOR`, `ADMIN` | Update existing product |
| `DELETE /products/{id}` | `marketgrid-product` (:8083) | `VENDOR`, `ADMIN` | Remove product |
| `PUT /products/{id}/stock` | `marketgrid-product` (:8083) | `VENDOR`, Internal | Adjust stock quantities |
| `POST /orders` | `marketgrid-order` (:8084) | `USER` | Place order (auto-reduces stock) |
| `GET /orders` | `marketgrid-order` (:8084) | `USER` | Customer order history |
| `GET /vendors` | `marketgrid-vendor` (:8082) | `VENDOR`, `ADMIN` | List all vendors |
| `POST /vendors` | `marketgrid-vendor` (:8082) | `VENDOR` | Register vendor business profile |
| `GET /vendors/by-email` | `marketgrid-vendor` (:8082) | Authenticated | Look up vendor by user email |

---

## ⚙️ How to Start the Spring Boot Backend

To run the live Spring Boot microservices on Windows:

1. **Start Eureka Server** (Port 8761):
   ```powershell
   cd "C:\Users\DELL\OneDrive\Desktop\HACKATHON\marketgrid-eureka"
   .\mvnw.cmd spring-boot:run
   ```

2. **Start User Service** (Port 8081):
   ```powershell
   cd "C:\Users\DELL\OneDrive\Desktop\HACKATHON\marketgrid-user"
   .\mvnw.cmd spring-boot:run
   ```

3. **Start Vendor Service** (Port 8082):
   ```powershell
   cd "C:\Users\DELL\OneDrive\Desktop\HACKATHON\marketgrid-vendor"
   .\mvnw.cmd spring-boot:run
   ```

4. **Start Product Service** (Port 8083):
   ```powershell
   cd "C:\Users\DELL\OneDrive\Desktop\HACKATHON\marketgrid-product"
   .\mvnw.cmd spring-boot:run
   ```

5. **Start Order Service** (Port 8084):
   ```powershell
   cd "C:\Users\DELL\OneDrive\Desktop\HACKATHON\marketgrid-order"
   .\mvnw.cmd spring-boot:run
   ```

6. **Start API Gateway** (Port 8080):
   ```powershell
   cd "C:\Users\DELL\OneDrive\Desktop\HACKATHON\marketgrid-gateway"
   .\mvnw.cmd spring-boot:run
   ```

---

## 🛡 Demo Mode & Offline Testing

If the Spring Boot services or PostgreSQL are currently offline, the frontend automatically switches to **Interactive Demo Mode**:
- Status pill in the navigation header clearly displays `Gateway Offline (Demo Mode)` or `Gateway :8080 (Online)`.
- Full catalogue search, filtering, cart management, simulated checkout, and vendor store creation will operate smoothly in memory via `localStorage`.
- Once you start the backend, it will immediately perform real REST calls with zero reconfiguration needed!
