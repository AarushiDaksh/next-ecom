import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true
        },
        title: String,
        price: Number,
        qty: Number
      }
    ],
    totalAmount: {
      type: Number,
      required: true
    },
    paymentMethod: {
      type: String,
      default: "WALLET"
    },
    status: {
      type: String,
      enum: ["PLACED", "CANCELLED"],
      default: "PLACED"
    }
  },
  { timestamps: true }
);

export const Order = mongoose.model("Order", OrderSchema);
