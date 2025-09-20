# 🏪 Supplier & Product CRUD Management System

A complete CRUD web application for managing suppliers and products, built with Node.js, Express.js, MongoDB using MVC architecture.
## 📁 Project Structure
```
supplier-product-crud/
├── controllers/         # Business logic
│   ├── productController.js
│   └── supplierController.js
├── models/             # Database schemas
│   ├── Product.js
│   └── Supplier.js
├── routes/             # API routes
│   ├── productRoutes.js
│   └── supplierRoutes.js
├── views/              # EJS templates
│   ├── partials/
│   ├── suppliers/
│   ├── products/
│   └── index.ejs
├── public/css/         # Static files
├── app.js              # Main application
└── package.json
```

## 🌐 API Endpoints

### Suppliers
- `GET /suppliers` - List all suppliers
- `GET /suppliers/new` - New supplier form
- `POST /suppliers` - Create supplier
- `GET /suppliers/:id/edit` - Edit form
- `POST /suppliers/:id/update` - Update supplier
- `DELETE /suppliers/:id` - Delete supplier

### Products
- `GET /products` - List all products
- `GET /products/new` - New product form
- `POST /products` - Create product
- `GET /products/:id/edit` - Edit form
- `POST /products/:id/update` - Update product
- `DELETE /products/:id` - Delete product

## 📊 Data Models

### Supplier
```javascript
{
  name: String (required),
  address: String,
  phone: String
}
```

### Product
```javascript
{
  name: String (required),
  price: Number (required),
  quantity: Number,
  address: String (required),
  phone: String (required),
  supplierId: ObjectId (ref: Supplier)
}
```
## 👨‍💻 Author

**Thai Van Son** - Service Programming - Lab05

---
*Built with Node.js, Express.js, MongoDB for learning MVC architecture.*