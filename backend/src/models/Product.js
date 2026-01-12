import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    images: { type: [String], default: [] },
    category: { type: String, default: "General" },
    stock: { type: Number, default: 10, min: 0 }
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", ProductSchema);
