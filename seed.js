// Seed script để tạo dữ liệu mẫu cho dự án
// Chạy: node seed.js

import mongoose from "mongoose";
import Supplier from "./models/Supplier.js";
import Product from "./models/Product.js";
import User from "./models/User.js";
import dotenv from "dotenv";

dotenv.config();

async function seedDatabase() {
  try {
    // Kết nối MongoDB
    const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/supplier-product-crud";
    await mongoose.connect(mongoURI);
    console.log("✅ Connected to MongoDB");

    // Xóa dữ liệu cũ
    await User.deleteMany({});
    await Supplier.deleteMany({});
    await Product.deleteMany({});
    console.log("🗑️ Cleared existing data");

    // Tạo user mẫu
    const users = await User.create([
      {
        username: "admin",
        email: "admin@example.com",
        password: "123456",
        phone: "0901234567"
      },
      {
        username: "manager",
        email: "manager@example.com", 
        password: "123456",
        phone: "0907654321"
      }
    ]);
    console.log(`✅ Created ${users.length} users`);

    // Tạo dữ liệu mẫu cho Suppliers
    const suppliers = await Supplier.create([
      {
        name: "Công ty TNHH ABC",
        address: "123 Đường Lê Lợi, Quận 1, TP.HCM",
        phone: "028-1234-5678"
      },
      {
        name: "Công ty Cổ phần XYZ",
        address: "456 Đường Nguyễn Huệ, Quận 1, TP.HCM", 
        phone: "028-8765-4321"
      },
      {
        name: "Doanh nghiệp DEF",
        address: "789 Đường Võ Văn Tần, Quận 3, TP.HCM",
        phone: "028-5555-1234"
      },
      {
        name: "Công ty GHI Ltd",
        address: "321 Đường Điện Biên Phủ, Quận Bình Thạnh, TP.HCM",
        phone: "028-9999-8888"
      },
      {
        name: "Tập đoàn Tech Solutions",
        address: "50 Đường Cách Mạng Tháng 8, Quận 10, TP.HCM",
        phone: "028-7777-6666"
      }
    ]);
    console.log(`✅ Created ${suppliers.length} suppliers`);

    // Tạo dữ liệu mẫu cho Products
    const products = await Product.create([
      {
        name: "Laptop Dell Inspiron 15",
        price: 15999000,
        quantity: 50,
        supplierId: suppliers[0]._id
      },
      {
        name: "iPhone 14 Pro Max", 
        price: 28999000,
        quantity: 25,
        supplierId: suppliers[1]._id
      },
      {
        name: "Samsung Galaxy S23",
        price: 19999000,
        quantity: 30,
        supplierId: suppliers[1]._id
      },
      {
        name: "MacBook Air M2",
        price: 32999000,
        quantity: 15,
        supplierId: suppliers[0]._id
      },
      {
        name: "iPad Pro 11 inch",
        price: 22999000,
        quantity: 20,
        supplierId: suppliers[2]._id
      },
      {
        name: "Asus ROG Gaming Laptop",
        price: 35999000,
        quantity: 12,
        supplierId: suppliers[3]._id
      },
      {
        name: "Sony WH-1000XM4 Headphones",
        price: 7999000,
        quantity: 40,
        supplierId: suppliers[2]._id
      },
      {
        name: "LG 27 inch 4K Monitor",
        price: 8999000,
        quantity: 18,
        supplierId: suppliers[3]._id
      },
      {
        name: "Logitech MX Master 3 Mouse",
        price: 2499000,
        quantity: 60,
        supplierId: suppliers[4]._id
      },
      {
        name: "Mechanical Keyboard RGB",
        price: 3599000,
        quantity: 35,
        supplierId: suppliers[4]._id
      },
      {
        name: "Canon EOS R6 Camera",
        price: 55999000,
        quantity: 8,
        supplierId: suppliers[2]._id
      },
      {
        name: "Nintendo Switch OLED",
        price: 8999000,
        quantity: 22,
        supplierId: suppliers[1]._id
      }
    ]);
    console.log(`✅ Created ${products.length} products`);

    console.log("\n🎉 Database seeded successfully!");
    console.log("\nSample users created:");
    console.log("Username: admin, Password: 123456");
    console.log("Username: manager, Password: 123456");
    
    console.log(`\n📊 Summary:`);
    console.log(`- Users: ${users.length}`);
    console.log(`- Suppliers: ${suppliers.length}`); 
    console.log(`- Products: ${products.length}`);

  } catch (error) {
    console.error("❌ Error seeding database:", error);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 Database connection closed");
  }
}

// Chạy seeding
seedDatabase();