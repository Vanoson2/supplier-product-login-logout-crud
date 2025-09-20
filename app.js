import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import session from "express-session";
import MongoStore from "connect-mongo";
import path from "path";

// Route imports
import supplierRoutes from "./routes/supplierRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";

// Model imports
import Supplier from "./models/Supplier.js";

// Utility imports - removed unnecessary response helpers

// Load environment variables
dotenv.config();

// Constants
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/supplier-product-crud';
const SESSION_SECRET = process.env.SESSION_SECRET || 'your-secret-key';
const NODE_ENV = process.env.NODE_ENV || 'development';

// Initialize Express app
const app = express();

// Configure view engine
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));
app.set('view cache', NODE_ENV === 'production'); // Cache views in production only

// Middleware configuration
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // For JSON parsing in API requests
app.use(express.static("public"));

// Database connection
console.log("MongoDB URI:", MONGO_URI);
mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch(err => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

// Session configuration
app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: MONGO_URI,
    touchAfter: 24 * 3600 // 24 hours lazy session update
  }),
  cookie: {
    secure: false, // Set to true if using HTTPS
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 // 24 hours
  }
}));

// Global middleware to pass user to all templates
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// Debug middleware (only in development)
if (NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
  });
}

// Home route
app.get("/", async (req, res) => {
  try {
    const suppliers = await Supplier.find().sort({ name: 1 });
    res.render("index", { suppliers: suppliers || [] });
  } catch (error) {
    console.error("Error loading home page:", error);
    res.status(500).render("error", { message: "Failed to load home page" });
  }
});

// Route mounting
app.use("/auth", authRoutes);
app.use("/suppliers", supplierRoutes);
app.use("/products", productRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error("Global error handler:", err);
  
  // Check if response was already sent
  if (res.headersSent) {
    return next(err);
  }
  
  const statusCode = err.statusCode || 500;
  const message = NODE_ENV === 'production' ? 'Internal server error' : err.message;
  
  res.status(statusCode).render("error", { 
    message,
    user: req.session.user || null 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).render("error", {
    message: "Page not found",
    user: req.session.user || null
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📊 Environment: ${NODE_ENV}`);
});
