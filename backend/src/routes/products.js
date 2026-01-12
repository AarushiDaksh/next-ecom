import express from "express";
import mongoose from "mongoose";
import { Product } from "../models/Product.js";

const router = express.Router();

// GET /api/products?search=&category=
router.get("/", async (req, res, next) => {
  try {
    const { search = "", category = "" } = req.query;

    const filter = {};
    if (search) filter.title = { $regex: String(search), $options: "i" };
    if (category) filter.category = String(category);

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (e) {
    next(e);
  }
});

// GET /api/products/:id
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: "Invalid product id" });

    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } catch (e) {
    next(e);
  }
});

export default router;
