import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import supplierRoutes from "./routes/supplierRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import path from "path";

dotenv.config();
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const mongoURI = process.env.MONGO_URI;
console.log("MongoDB URI:", mongoURI);
mongoose.connect(mongoURI).then(() => console.log("MongoDB connected"));

app.get("/", (req, res) => res.render("index"));
app.use("/suppliers", supplierRoutes);
app.use("/products", productRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running http://localhost:${PORT}`));
