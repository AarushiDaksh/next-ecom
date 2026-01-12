import express from "express";
import { User } from "../models/User.js";
import { Wallet } from "../models/Wallet.js";

const router = express.Router();

/**
 * POST /api/users
 * Demo user creation
 */
router.post("/", async (req, res, next) => {
  try {
    const { name, email } = req.body;

    const user = await User.create({ name, email });

    await Wallet.create({
      userId: user._id,
      balance: 50000 // demo balance
    });

    res.status(201).json(user);
  } catch (e) {
    next(e);
  }
});

export default router;
