import express from "express";
import { Product } from "../models/Product.js";
import { Order } from "../models/Order.js";
import { Wallet } from "../models/Wallet.js";
import { requireAuth } from "../middlewares/auth.js";

const router = express.Router();

/**
 * POST /api/orders (AUTH REQUIRED)
 * body: { items: [{ productId, qty }] }
 */
router.post("/", requireAuth, async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Order items required" });
    }

    let totalAmount = 0;
    const enrichedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ message: "Product not found" });

      if (product.stock < item.qty) {
        return res.status(400).json({ message: `Insufficient stock for ${product.title}` });
      }

      enrichedItems.push({
        productId: product._id,
        title: product.title,
        price: product.price,
        qty: item.qty
      });

      totalAmount += product.price * item.qty;
    }

    const wallet = await Wallet.findOne({ userId });
    if (!wallet) return res.status(404).json({ message: "Wallet not found" });

    if (wallet.balance < totalAmount) {
      return res.status(400).json({ message: "Insufficient wallet balance" });
    }

    wallet.balance -= totalAmount;
    await wallet.save();

    for (const it of enrichedItems) {
      await Product.updateOne({ _id: it.productId }, { $inc: { stock: -it.qty } });
    }

    const order = await Order.create({
      userId,
      items: enrichedItems,
      totalAmount,
      paymentMethod: "WALLET",
      status: "PLACED"
    });

    res.status(201).json(order);
  } catch (e) {
    next(e);
  }
});

export default router;
