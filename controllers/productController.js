import Product from "../models/Product.js";
import Supplier from "../models/Supplier.js";

export const index = async (req, res) => {
  try {
    const products = await Product.find().populate("supplierId", "name");
    res.render("products/index", { products });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).render("error", { message: "Failed to load products" });
  }
};

export const newForm = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.render("products/new", { suppliers });
  } catch (error) {
    console.error("Error loading new product form:", error);
    res.status(500).render("error", { message: "Failed to load form" });
  }
};

export const create = async (req, res) => {
  try {
    const { name, price, quantity, address, phone, supplierId } = req.body;
    
    // Enhanced Validation
    if (!name || name.trim().length === 0) {
      return res.status(400).render("error", { message: "Product name is required" });
    }
    if (name.trim().length < 2) {
      return res.status(400).render("error", { message: "Product name must be at least 2 characters long" });
    }
    if (!price || isNaN(price) || parseFloat(price) <= 0) {
      return res.status(400).render("error", { message: "Valid price (greater than 0) is required" });
    }
    if (parseFloat(price) > 999999) {
      return res.status(400).render("error", { message: "Price cannot exceed 999,999" });
    }
    if (quantity && (isNaN(quantity) || parseInt(quantity) < 0)) {
      return res.status(400).render("error", { message: "Quantity must be a non-negative number" });
    }
    if (!address || address.trim().length === 0) {
      return res.status(400).render("error", { message: "Address is required" });
    }
    if (address.trim().length < 5) {
      return res.status(400).render("error", { message: "Address must be at least 5 characters long" });
    }
    if (!phone || phone.trim().length === 0) {
      return res.status(400).render("error", { message: "Phone number is required" });
    }
    // Phone validation (basic format check)
    const phoneRegex = /^[\d\s\-\+\(\)]{8,15}$/;
    if (!phoneRegex.test(phone.trim())) {
      return res.status(400).render("error", { message: "Phone number must be 8-15 digits and may contain spaces, dashes, or parentheses" });
    }
    if (!supplierId) {
      return res.status(400).render("error", { message: "Supplier is required" });
    }
    // Check if supplier exists
    const supplier = await Supplier.findById(supplierId);
    if (!supplier) {
      return res.status(400).render("error", { message: "Selected supplier does not exist" });
    }
    
    await Product.create(req.body);
    res.redirect("/products");
  } catch (error) {
    console.error("Error creating product:", error);
    if (error.name === 'ValidationError') {
      res.status(400).render("error", { message: "Invalid product data provided" });
    } else {
      res.status(500).render("error", { message: "Failed to create product" });
    }
  }
};

export const editForm = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("supplierId");
    if (!product) {
      return res.status(404).render("error", { message: "Product not found" });
    }
    const suppliers = await Supplier.find();
    res.render("products/edit", { product, suppliers });
  } catch (error) {
    console.error("Error loading edit form:", error);
    res.status(500).render("error", { message: "Failed to load edit form" });
  }
};

export const update = async (req, res) => {
  try {
    const { name, price, quantity, address, phone, supplierId } = req.body;
    
    // Enhanced Validation
    if (!name || name.trim().length === 0) {
      return res.status(400).render("error", { message: "Product name is required" });
    }
    if (name.trim().length < 2) {
      return res.status(400).render("error", { message: "Product name must be at least 2 characters long" });
    }
    if (!price || isNaN(price) || parseFloat(price) <= 0) {
      return res.status(400).render("error", { message: "Valid price (greater than 0) is required" });
    }
    if (parseFloat(price) > 999999) {
      return res.status(400).render("error", { message: "Price cannot exceed 999,999" });
    }
    if (quantity && (isNaN(quantity) || parseInt(quantity) < 0)) {
      return res.status(400).render("error", { message: "Quantity must be a non-negative number" });
    }
    if (!address || address.trim().length === 0) {
      return res.status(400).render("error", { message: "Address is required" });
    }
    if (address.trim().length < 5) {
      return res.status(400).render("error", { message: "Address must be at least 5 characters long" });
    }
    if (!phone || phone.trim().length === 0) {
      return res.status(400).render("error", { message: "Phone number is required" });
    }
    // Phone validation (basic format check)
    const phoneRegex = /^[\d\s\-\+\(\)]{8,15}$/;
    if (!phoneRegex.test(phone.trim())) {
      return res.status(400).render("error", { message: "Phone number must be 8-15 digits and may contain spaces, dashes, or parentheses" });
    }
    if (!supplierId) {
      return res.status(400).render("error", { message: "Supplier is required" });
    }
    // Check if supplier exists
    const supplier = await Supplier.findById(supplierId);
    if (!supplier) {
      return res.status(400).render("error", { message: "Selected supplier does not exist" });
    }
    
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) {
      return res.status(404).render("error", { message: "Product not found" });
    }
    res.redirect("/products");
  } catch (error) {
    console.error("Error updating product:", error);
    if (error.name === 'ValidationError') {
      res.status(400).render("error", { message: "Invalid product data provided" });
    } else {
      res.status(500).render("error", { message: "Failed to update product" });
    }
  }
};

export const remove = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).render("error", { message: "Product not found" });
    }
    res.redirect("/products");
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).render("error", { message: "Failed to delete product" });
  }
};
