import Supplier from "../models/Supplier.js";

// Helper function to check if request wants JSON
const isAjaxRequest = (req) => {
  return req.headers.accept && req.headers.accept.includes('application/json');
};

// Simple inline validation functions
const validateSupplierData = (data) => {
  const errors = [];
  
  // Validate name
  if (!data.name || typeof data.name !== 'string' || data.name.trim().length < 2) {
    errors.push("Supplier name must be at least 2 characters long");
  }
  if (data.name && data.name.trim().length > 100) {
    errors.push("Supplier name cannot exceed 100 characters");
  }
  
  // Validate address (optional)
  if (data.address) {
    if (data.address.trim().length < 5) {
      errors.push("Address must be at least 5 characters long");
    }
    if (data.address.trim().length > 255) {
      errors.push("Address cannot exceed 255 characters");
    }
  }
  
  // Validate phone (optional)
  if (data.phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{8,15}$/;
    if (!phoneRegex.test(data.phone.trim())) {
      errors.push("Phone number must be 8-15 digits and may contain spaces, dashes, or parentheses");
    }
  }
  
  return errors;
};

// Get all suppliers
export const index = async (req, res) => {
  try {
    const suppliers = await Supplier.find().sort({ name: 1 });
    res.render("suppliers/index", { suppliers });
  } catch (error) {
    console.error("Error fetching suppliers:", error);
    res.status(500).render("error", { message: "Failed to load suppliers" });
  }
};

// Show new supplier form
export const newForm = (req, res) => {
  res.render("suppliers/new");
};

// Create new supplier
export const create = async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    const supplierData = { name, address, phone };
    
    // Validate input data
    const validationErrors = validateSupplierData(supplierData);
    if (validationErrors.length > 0) {
      return res.status(400).render("error", { message: validationErrors.join(', ') });
    }
    
    // Create supplier
    const supplier = await Supplier.create({
      name: name.trim(),
      address: address ? address.trim() : undefined,
      phone: phone ? phone.trim() : undefined
    });
    
    if (isAjaxRequest(req)) {
      return res.json({ success: true, data: supplier, message: "Supplier created successfully" });
    }
    
    res.redirect("/suppliers");
  } catch (error) {
    console.error("Error creating supplier:", error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).render("error", { message: "Invalid supplier data provided" });
    }
    
    res.status(500).render("error", { message: "Failed to create supplier" });
  }
};

// Show edit supplier form
export const editForm = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    
    if (!supplier) {
      return res.status(404).render("error", { message: "Supplier not found" });
    }
    
    res.render("suppliers/edit", { supplier });
  } catch (error) {
    console.error("Error loading edit form:", error);
    res.status(500).render("error", { message: "Failed to load edit form" });
  }
};

// Update supplier
export const update = async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    const supplierData = { name, address, phone };
    
    // Validate input data
    const validationErrors = validateSupplierData(supplierData);
    if (validationErrors.length > 0) {
      return res.status(400).render("error", { message: validationErrors.join(', ') });
    }
    
    // Update supplier
    const supplier = await Supplier.findByIdAndUpdate(
      req.params.id,
      {
        name: name.trim(),
        address: address ? address.trim() : undefined,
        phone: phone ? phone.trim() : undefined
      },
      { new: true }
    );
    
    if (!supplier) {
      return res.status(404).render("error", { message: "Supplier not found" });
    }
    
    if (isAjaxRequest(req)) {
      return res.json({ success: true, data: supplier, message: "Supplier updated successfully" });
    }
    
    res.redirect("/suppliers");
  } catch (error) {
    console.error("Error updating supplier:", error);
    
    if (error.name === 'ValidationError') {
      return res.status(400).render("error", { message: "Invalid supplier data provided" });
    }
    
    res.status(500).render("error", { message: "Failed to update supplier" });
  }
};

// Delete supplier
export const remove = async (req, res) => {
  console.log("Supplier delete route accessed, ID:", req.params.id);
  console.log("User session:", req.session.user ? "authenticated" : "not authenticated");
  
  try {
    const supplier = await Supplier.findByIdAndDelete(req.params.id);
    console.log("Supplier deleted:", supplier ? "success" : "not found");
    
    if (!supplier) {
      if (isAjaxRequest(req)) {
        return res.status(404).json({ error: "Supplier not found" });
      }
      return res.status(404).render("error", { message: "Supplier not found" });
    }
    
    if (isAjaxRequest(req)) {
      return res.json({ success: true, message: "Supplier deleted successfully" });
    }
    
    res.redirect("/suppliers");
  } catch (error) {
    console.error("Error deleting supplier:", error);
    
    if (isAjaxRequest(req)) {
      return res.status(500).json({ error: "Failed to delete supplier" });
    }
    
    res.status(500).render("error", { message: "Failed to delete supplier" });
  }
};