import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, default: 0 },
  address: { type: String, required: true },
  phone: { type: String, required: true },
  supplierId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Supplier",
    required: true
  }
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
