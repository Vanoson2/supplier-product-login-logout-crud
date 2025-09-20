// Validation utility functions

export const validateString = (value, fieldName, minLength = 1, maxLength = 255) => {
  if (!value || typeof value !== 'string' || value.trim().length === 0) {
    return `${fieldName} is required`;
  }
  
  const trimmedValue = value.trim();
  
  if (trimmedValue.length < minLength) {
    return `${fieldName} must be at least ${minLength} characters long`;
  }
  
  if (trimmedValue.length > maxLength) {
    return `${fieldName} cannot exceed ${maxLength} characters`;
  }
  
  return null; // No error
};

export const validatePrice = (price) => {
  if (!price || isNaN(price)) {
    return "Price is required and must be a valid number";
  }
  
  const numPrice = parseFloat(price);
  
  if (numPrice <= 0) {
    return "Price must be greater than 0";
  }
  
  if (numPrice > 999999) {
    return "Price cannot exceed 999,999";
  }
  
  return null; // No error
};

export const validateQuantity = (quantity) => {
  if (quantity === undefined || quantity === null || quantity === '') {
    return null; // Quantity is optional
  }
  
  if (isNaN(quantity)) {
    return "Quantity must be a valid number";
  }
  
  const numQuantity = parseInt(quantity);
  
  if (numQuantity < 0) {
    return "Quantity must be a non-negative number";
  }
  
  return null; // No error
};

export const validatePhone = (phone, required = true) => {
  if (!phone || phone.trim().length === 0) {
    return required ? "Phone number is required" : null;
  }
  
  const phoneRegex = /^[\d\s\-\+\(\)]{8,15}$/;
  if (!phoneRegex.test(phone.trim())) {
    return "Phone number must be 8-15 digits and may contain spaces, dashes, or parentheses";
  }
  
  return null; // No error
};

export const validateObjectId = (id, fieldName = "ID") => {
  if (!id) {
    return `${fieldName} is required`;
  }
  
  // Basic MongoDB ObjectId validation (24 hex characters)
  const objectIdRegex = /^[0-9a-fA-F]{24}$/;
  if (!objectIdRegex.test(id)) {
    return `Invalid ${fieldName} format`;
  }
  
  return null; // No error
};

// Validate supplier data
export const validateSupplierData = (data) => {
  const errors = [];
  
  const nameError = validateString(data.name, "Supplier name", 2, 100);
  if (nameError) errors.push(nameError);
  
  if (data.address) {
    const addressError = validateString(data.address, "Address", 5, 255);
    if (addressError) errors.push(addressError);
  }
  
  if (data.phone) {
    const phoneError = validatePhone(data.phone, false);
    if (phoneError) errors.push(phoneError);
  }
  
  return errors;
};

// Validate product data
export const validateProductData = (data) => {
  const errors = [];
  
  const nameError = validateString(data.name, "Product name", 2, 100);
  if (nameError) errors.push(nameError);
  
  const priceError = validatePrice(data.price);
  if (priceError) errors.push(priceError);
  
  const quantityError = validateQuantity(data.quantity);
  if (quantityError) errors.push(quantityError);
  
  const addressError = validateString(data.address, "Address", 5, 255);
  if (addressError) errors.push(addressError);
  
  const phoneError = validatePhone(data.phone, true);
  if (phoneError) errors.push(phoneError);
  
  const supplierIdError = validateObjectId(data.supplierId, "Supplier");
  if (supplierIdError) errors.push(supplierIdError);
  
  return errors;
};