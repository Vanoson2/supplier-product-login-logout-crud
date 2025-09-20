// Seed script để tạo dữ liệu mẫu cho dự án
// Chạy: node seed.js

import mongoose from "mongoose";
import Supplier from "./models/Supplier.js";
import Product from "./models/Product.js";
import dotenv from "dotenv";

dotenv.config();

async function seedDatabase() {
  try {
    // Kết nối MongoDB
    const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/supplier-product-crud";
    await mongoose.connect(mongoURI);
    console.log("✅ Connected to MongoDB");

    // Xóa dữ liệu cũ
    await Supplier.deleteMany({});
    await Product.deleteMany({});
    console.log("🗑️ Cleared existing data");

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
      }
    ]);
    console.log(`✅ Created ${suppliers.length} suppliers`);

    // Tạo dữ liệu mẫu cho Products
    const products = await Product.create([
      {
        name: "Laptop Dell XPS 13",
        price: 25000000,
        quantity: 15,
        address: "Số 1, Đường ABC, Quận 1, TP.HCM",
        phone: "0901-234-567",
        supplierId: suppliers[0]._id
      },
      {
        name: "iPhone 15 Pro",
        price: 30000000,
        quantity: 25,
        address: "Số 2, Đường XYZ, Quận 1, TP.HCM",
        phone: "0902-345-678",
        supplierId: suppliers[0]._id
      },
      {
        name: "Samsung Galaxy S24",
        price: 22000000,
        quantity: 30,
        address: "Số 3, Đường DEF, Quận 3, TP.HCM",
        phone: "0903-456-789",
        supplierId: suppliers[1]._id
      },
      {
        name: "MacBook Air M2",
        price: 28000000,
        quantity: 10,
        address: "Số 4, Đường GHI, Quận Bình Thạnh, TP.HCM",
        phone: "0904-567-890",
        supplierId: suppliers[1]._id
      },
      {
        name: "iPad Pro 12.9",
        price: 20000000,
        quantity: 20,
        address: "Số 5, Đường JKL, Quận 2, TP.HCM",
        phone: "0905-678-901",
        supplierId: suppliers[2]._id
      },
      {
        name: "Surface Pro 9",
        price: 26000000,
        quantity: 12,
        address: "Số 6, Đường MNO, Quận 7, TP.HCM",
        phone: "0906-789-012",
        supplierId: suppliers[2]._id
      },
      {
        name: "Dell Monitor 27 inch",
        price: 8000000,
        quantity: 50,
        address: "Số 7, Đường PQR, Quận 10, TP.HCM",
        phone: "0907-890-123",
        supplierId: suppliers[3]._id
      },
      {
        name: "Logitech MX Master 3",
        price: 2500000,
        quantity: 100,
        address: "Số 8, Đường STU, Quận 4, TP.HCM",
        phone: "0908-901-234",
        supplierId: suppliers[3]._id
      }
    ]);
    console.log(`✅ Created ${products.length} products`);

    // Hiển thị thống kê
    console.log("\n📊 Database Statistics:");
    console.log(`- Suppliers: ${suppliers.length}`);
    console.log(`- Products: ${products.length}`);
    
    // Hiển thị danh sách suppliers
    console.log("\n🏢 Suppliers:");
    suppliers.forEach(s => {
      console.log(`  - ${s.name} (${s.phone})`);
    });

    // Hiển thị danh sách products với supplier
    console.log("\n📦 Products:");
    const productsWithSuppliers = await Product.find().populate("supplierId", "name");
    productsWithSuppliers.forEach(p => {
      console.log(`  - ${p.name} - $${p.price.toLocaleString()} (${p.supplierId.name})`);
    });

    console.log("\n🎉 Database seeded successfully!");
    console.log("🌐 Visit http://localhost:3000 to see the application");

  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("✅ Disconnected from MongoDB");
  }
}

seedDatabase();
