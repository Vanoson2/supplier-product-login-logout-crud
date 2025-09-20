import Product from "../models/Product.js";
import Supplier from "../models/Supplier.js";

// Helper function to check if request wants JSON
const isAjaxRequest = (req) => {
  return req.headers.accept && req.headers.accept.includes('application/json');
};

// Simple inline validation functions
const validateProductData = (data) => {
  const errors = [];
  
  // Validate name
  if (!data.name || typeof data.name !== 'string' || data.name.trim().length < 2) {
    errors.push("Product name must be at least 2 characters long");
  }
  if (data.name && data.name.trim().length > 100) {
    errors.push("Product name cannot exceed 100 characters");
  }
  
  // Validate price
  if (!data.price || isNaN(data.price)) {
    errors.push("Price must be a valid number");
  } else {
    const numPrice = parseFloat(data.price);
    if (numPrice < 0.01) {
      errors.push("Price must be at least 0.01");
    }
  }
  
  // Validate quantity (optional, defaults to 0)
  if (data.quantity !== undefined && data.quantity !== null && data.quantity !== '') {
    if (isNaN(data.quantity)) {
      errors.push("Quantity must be a valid number");
    } else {
      const numQuantity = parseInt(data.quantity);
      if (numQuantity < 0) {
        errors.push("Quantity must be non-negative");
      }
    }
  }
  
  // Validate supplier ID
  if (!data.supplierId) {
    errors.push("Supplier is required");
  } else {
    // Basic MongoDB ObjectId validation (24 hex characters)
    const objectIdRegex = /^[0-9a-fA-F]{24}$/;
    if (!objectIdRegex.test(data.supplierId)) {
      errors.push("Invalid supplier ID format");
    }
  }
  
  return errors;
};

// Get all products with search and filter functionality
export const index = async (req, res) => {
  try {
    const { search, supplier } = req.query;
    const filter = buildProductFilter(search, supplier);
    
    const [products, suppliers] = await Promise.all([
      Product.find(filter).populate("supplierId", "name address phone"),
      Supplier.find().sort({ name: 1 })
    ]);
    
    res.render("products/index", { 
      products, 
      suppliers,
      currentSearch: search || '',
      currentSupplier: supplier || ''
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).render("error", { message: "Failed to load products" });
  }
};

// Helper function to build product filter
const buildProductFilter = (search, supplier) => {
  const filter = {};
  
  if (search && search.trim()) {
    filter.name = { $regex: search.trim(), $options: 'i' };
  }
  
  if (supplier && supplier.trim()) {
    filter.supplierId = supplier;
  }
  
  return filter;
};

// Show new product form
export const newForm = async (req, res) => {
  try {
    const suppliers = await Supplier.find().sort({ name: 1 });
    res.render("products/new", { suppliers });
  } catch (error) {
    console.error("Error loading new product form:", error);
    res.status(500).render("error", { message: "Failed to load form" });
  }
};

// Create new product
export const create = async (req, res) => {
  try {
    const { name, price, quantity, supplierId } = req.body;
    const productData = { name, price, quantity, supplierId };
    
    // Validate input data
    const validationErrors = validateProductData(productData);
    if (validationErrors.length > 0) {
      return res.status(400).render("error", { message: validationErrors.join(', ') });
    }
    
    // Check if supplier exists
    const supplier = await Supplier.findById(supplierId);
    if (!supplier) {
      return res.status(400).render("error", { message: "Selected supplier does not exist" });
    }
    
    // Create product
    await Product.create({
      name: name.trim(),
      price: parseFloat(price),
      quantity: parseInt(quantity) || 0,
      supplierId
    });
    
    if (isAjaxRequest(req)) {
      return res.json({ success: true, message: "Product created successfully" });
    }
    
    res.redirect("/products");
  } catch (error) {
    console.error("Error creating product:", error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).render("error", { message: "Invalid product data provided" });
    }
    
    return res.status(500).render("error", { message: "Failed to create product" });
  }
};

// Show edit product form
export const editForm = async (req, res) => {
  try {
    const [product, suppliers] = await Promise.all([
      Product.findById(req.params.id).populate("supplierId"),
      Supplier.find().sort({ name: 1 })
    ]);
    
    if (!product) {
      return res.status(404).render("error", { message: "Product not found" });
    }
    
    res.render("products/edit", { product, suppliers });
  } catch (error) {
    console.error("Error loading edit form:", error);
    res.status(500).render("error", { message: "Failed to load edit form" });
  }
};

// Update product
export const update = async (req, res) => {
  try {
    const { name, price, quantity, supplierId } = req.body;
    const productData = { name, price, quantity, supplierId };
    
    // Validate input data
    const validationErrors = validateProductData(productData);
    if (validationErrors.length > 0) {
      return res.status(400).render("error", { message: validationErrors.join(', ') });
    }
    
    // Check if supplier exists
    const supplier = await Supplier.findById(supplierId);
    if (!supplier) {
      return res.status(400).render("error", { message: "Selected supplier does not exist" });
    }
    
    // Update product
    const product = await Product.findByIdAndUpdate(
      req.params.id, 
      {
        name: name.trim(),
        price: parseFloat(price),
        quantity: parseInt(quantity) || 0,
        supplierId
      }, 
      { new: true }
    );
    
    if (!product) {
      return res.status(404).render("error", { message: "Product not found" });
    }
    
    if (isAjaxRequest(req)) {
      return res.json({ success: true, data: product, message: "Product updated successfully" });
    }
    
    res.redirect("/products");
  } catch (error) {
    console.error("Error updating product:", error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).render("error", { message: "Invalid product data provided" });
    }
    
    return res.status(500).render("error", { message: "Failed to update product" });
  }
};

// Delete product
export const remove = async (req, res) => {
  console.log("Product delete route accessed, ID:", req.params.id);
  console.log("User session:", req.session.user ? "authenticated" : "not authenticated");
  
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    console.log("Product deleted:", product ? "success" : "not found");
    
    if (!product) {
      if (isAjaxRequest(req)) {
        return res.status(404).json({ error: "Product not found" });
      }
      return res.status(404).render("error", { message: "Product not found" });
    }
    
    if (isAjaxRequest(req)) {
      return res.json({ success: true, message: "Product deleted successfully" });
    }
    
    res.redirect("/products");
  } catch (error) {
    console.error("Error deleting product:", error);
    
    if (isAjaxRequest(req)) {
      return res.status(500).json({ error: "Failed to delete product" });
    }
    
    res.status(500).render("error", { message: "Failed to delete product" });
  }
};
