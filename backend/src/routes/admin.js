import express from "express";
import { requireAdmin } from "../middlewares/requireAdmin.js";
import { adminPass } from "../middlewares/adminPass.js";
import { Product } from "../models/Product.js";
import { Order } from "../models/Order.js";
import { Wallet } from "../models/Wallet.js";

const router = express.Router();

// protect ALL admin routes
router.use(requireAdmin);
router.use(adminPass);

/**
 * POST /api/admin/products
 */
router.post("/products", async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (e) {
    next(e);
  }
});

/**
 * GET /api/admin/orders
 */
router.get("/orders", async (req, res, next) => {
  try {
    const orders = await Order.find().populate("userId", "name email");
    res.json(orders);
  } catch (e) {
    next(e);
  }
});

/**
 * POST /api/admin/wallet/topup
 */
router.post("/wallet/topup", async (req, res, next) => {
  try {
    const { userId, amount } = req.body;

    if (!userId || amount <= 0) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const wallet = await Wallet.findOneAndUpdate(
      { userId },
      { $inc: { balance: amount } },
      { new: true }
    );

    if (!wallet) return res.status(404).json({ message: "Wallet not found" });

    res.json(wallet);
  } catch (e) {
    next(e);
  }
});

export default router;
