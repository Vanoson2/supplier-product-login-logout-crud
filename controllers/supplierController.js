import Supplier from "../models/Supplier.js";

export const index = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.render("suppliers/index", { suppliers });
  } catch (error) {
    console.error("Error fetching suppliers:", error);
    res.status(500).render("error", { message: "Failed to load suppliers" });
  }
};

export const newForm = (req, res) => {
  try {
    res.render("suppliers/new");
  } catch (error) {
    console.error("Error loading new supplier form:", error);
    res.status(500).render("error", { message: "Failed to load form" });
  }
};

export const create = async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    
    // Enhanced Validation
    if (!name || name.trim().length === 0) {
      return res.status(400).render("error", { message: "Supplier name is required" });
    }
    if (name.trim().length < 2) {
      return res.status(400).render("error", { message: "Supplier name must be at least 2 characters long" });
    }
    if (name.trim().length > 100) {
      return res.status(400).render("error", { message: "Supplier name cannot exceed 100 characters" });
    }
    if (address && address.trim().length > 0 && address.trim().length < 5) {
      return res.status(400).render("error", { message: "Address must be at least 5 characters long if provided" });
    }
    if (phone && phone.trim().length > 0) {
      const phoneRegex = /^[\d\s\-\+\(\)]{8,15}$/;
      if (!phoneRegex.test(phone.trim())) {
        return res.status(400).render("error", { message: "Phone number must be 8-15 digits and may contain spaces, dashes, or parentheses" });
      }
    }
    
    await Supplier.create(req.body);
    res.redirect("/suppliers");
  } catch (error) {
    console.error("Error creating supplier:", error);
    if (error.name === 'ValidationError') {
      res.status(400).render("error", { message: "Invalid supplier data provided" });
    } else {
      res.status(500).render("error", { message: "Failed to create supplier" });
    }
  }
};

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

export const update = async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    
    // Enhanced Validation
    if (!name || name.trim().length === 0) {
      return res.status(400).render("error", { message: "Supplier name is required" });
    }
    if (name.trim().length < 2) {
      return res.status(400).render("error", { message: "Supplier name must be at least 2 characters long" });
    }
    if (name.trim().length > 100) {
      return res.status(400).render("error", { message: "Supplier name cannot exceed 100 characters" });
    }
    if (address && address.trim().length > 0 && address.trim().length < 5) {
      return res.status(400).render("error", { message: "Address must be at least 5 characters long if provided" });
    }
    if (phone && phone.trim().length > 0) {
      const phoneRegex = /^[\d\s\-\+\(\)]{8,15}$/;
      if (!phoneRegex.test(phone.trim())) {
        return res.status(400).render("error", { message: "Phone number must be 8-15 digits and may contain spaces, dashes, or parentheses" });
      }
    }
    
    const supplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!supplier) {
      return res.status(404).render("error", { message: "Supplier not found" });
    }
    res.redirect("/suppliers");
  } catch (error) {
    console.error("Error updating supplier:", error);
    if (error.name === 'ValidationError') {
      res.status(400).render("error", { message: "Invalid supplier data provided" });
    } else {
      res.status(500).render("error", { message: "Failed to update supplier" });
    }
  }
};

export const remove = async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndDelete(req.params.id);
    if (!supplier) {
      return res.status(404).render("error", { message: "Supplier not found" });
    }
    res.redirect("/suppliers");
  } catch (error) {
    console.error("Error deleting supplier:", error);
    res.status(500).render("error", { message: "Failed to delete supplier" });
  }
};
