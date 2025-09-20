# 🏪 Supplier & Product CRUD Management System

A complete CRUD web application for managing suppliers and products, built with Node.js, Express.js, MongoDB using MVC architecture.

## � Project Description

A comprehensive supplier and product management website with full CRUD functionality and user authentication:

### 🏢 Supplier Information
- ✅ Supplier name
- ✅ Address  
- ✅ Phone number

### 📦 Product Information
- ✅ Product name
- ✅ Price
- ✅ Quantity
- ✅ Reference to supplier

### 🏠 Homepage Interface
- ✅ Filter products by supplier name
- ✅ Search products by name
- ✅ Navigation with authentication

### 🔐 User Authentication
- ✅ Login/logout using sessions and cookies
- ✅ Registration page
- ✅ Forgot password functionality
- ✅ Middleware to protect admin routes

### ⚙️ CRUD Administration
- ✅ Product management (Create, Read, Update, Delete)
- ✅ Supplier management (Create, Read, Update, Delete)
- ✅ Login required for all administrative operations
```
├── controllers/         # Controllers (MVC)
│   ├── authController.js    # Authentication handling
│   ├── productController.js # Product management + search/filter
│   └── supplierController.js # Supplier management
├── middleware/          # Middleware functions
│   └── auth.js             # Authentication middleware
├── models/              # Models (MongoDB Schema)
│   ├── User.js             # User with bcrypt hash
│   ├── Product.js          # Product linked to supplier
│   └── Supplier.js         # Supplier information
├── routes/              # Routes definition
│   ├── authRoutes.js       # Auth: login/register/logout/forgot
│   ├── productRoutes.js    # Product CRUD with auth protection
│   └── supplierRoutes.js   # Supplier CRUD with auth protection
├── views/               # EJS Templates
│   ├── auth/               # Login, register, forgot-password
│   ├── products/           # Product list, new, edit with search
│   ├── suppliers/          # Supplier list, new, edit
│   └── partials/           # Header with auth nav, footer
├── public/css/          # Custom CSS styling
├── app.js              # Main app with session config
└── seed.js             # Database seeding with sample data
```

## 🔗 API Routes

### Authentication
- `GET /auth/login` - Login page
- `POST /auth/login` - Process login
- `GET /auth/register` - Registration page
- `POST /auth/register` - Process registration
- `POST /auth/logout` - Logout user
- `GET /auth/forgot-password` - Forgot password page

### Suppliers
- `GET /suppliers` - List all suppliers
- `GET /suppliers/new` - New supplier form
- `POST /suppliers` - Create supplier
- `GET /suppliers/:id/edit` - Edit form
- `POST /suppliers/:id/update` - Update supplier
- `DELETE /suppliers/:id` - Delete supplier

### Products
- `GET /products` - List all products (with search/filter)
- `GET /products/new` - New product form
- `POST /products` - Create product
- `GET /products/:id/edit` - Edit form
- `POST /products/:id/update` - Update product
- `DELETE /products/:id` - Delete product

## 📊 Database Schema

### Users
```javascript
{
  username: String (unique, required),
  email: String (unique, required, lowercase), 
  password: String (hashed with bcrypt),
  phone: String (required)
}
```

### Suppliers
```javascript
{
  name: String (required),
  address: String,
  phone: String
}
```

### Products
```javascript
{
  name: String (required),
  price: Number (required, min: 0.01),
  quantity: Number (default: 0, min: 0),
  supplierId: ObjectId (ref: Supplier, required)
}


## 👤 Default Users (after seeding)

- **Username**: `admin` | **Password**: `123456`
- **Username**: `manager` | **Password**: `123456`
