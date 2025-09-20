// Demo script để test dự án CRUD
// Chạy: node test-demo.js

import mongoose from "mongoose";
import Supplier from "./modal/Supplier.js";
import Product from "./modal/Product.js";
import dotenv from "dotenv";

dotenv.config();

async function testCRUD() {
  try {
    // Kết nối MongoDB
    const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/supplier-product-crud";
    await mongoose.connect(mongoURI);
    console.log("✅ Connected to MongoDB");

    // Test tạo Supplier
    console.log("\n📝 Testing Supplier CRUD...");
    
    const supplier = await Supplier.create({
      name: "Công ty ABC",
      address: "123 Đường ABC, Quận 1, TP.HCM",
      phone: "0123456789"
    });
    console.log("✅ Created supplier:", supplier.name);

    // Test tạo Product
    console.log("\n📝 Testing Product CRUD...");
    
    const product = await Product.create({
      name: "Sản phẩm XYZ",
      price: 150000,
      quantity: 50,
      address: "456 Đường XYZ, Quận 2, TP.HCM", 
      phone: "0987654321",
      supplierId: supplier._id
    });
    console.log("✅ Created product:", product.name);

    // Test đọc dữ liệu
    console.log("\n📖 Testing READ operations...");
    
    const suppliers = await Supplier.find();
    console.log("✅ Found suppliers:", suppliers.length);
    
    const products = await Product.find().populate("supplierId");
    console.log("✅ Found products:", products.length);
    console.log("✅ Product with supplier:", products[0].name, "->", products[0].supplierId.name);

    // Test cập nhật
    console.log("\n✏️ Testing UPDATE operations...");
    
    await Supplier.findByIdAndUpdate(supplier._id, { 
      name: "Công ty ABC (Updated)" 
    });
    console.log("✅ Updated supplier");

    await Product.findByIdAndUpdate(product._id, {
      name: "Sản phẩm XYZ (Updated)"
    });
    console.log("✅ Updated product");

    // Test xóa
    console.log("\n🗑️ Testing DELETE operations...");
    
    await Product.findByIdAndDelete(product._id);
    console.log("✅ Deleted product");
    
    await Supplier.findByIdAndDelete(supplier._id);
    console.log("✅ Deleted supplier");

    console.log("\n🎉 All CRUD operations tested successfully!");
    
  } catch (error) {
    console.error("❌ Error:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("✅ Disconnected from MongoDB");
  }
}

testCRUD();