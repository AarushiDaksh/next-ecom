import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import productsRoutes from "./routes/products.js";
import ordersRoutes from "./routes/orders.js";
import adminRoutes from "./routes/admin.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";
import usersRoutes from "./routes/users.js";
import authRoutes from "./routes/auth.js";


dotenv.config();

const app = express();

app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.use(
  cors({
    origin: process.env.FRONTEND_URL?.split(",") || ["http://localhost:3000"],
    credentials: true
  })
);


app.get("/", (req, res) => {
  res.json({ status: "Backend running" });
});

app.get("/health", (req, res) => res.json({ ok: true }));
app.use("/api/users", usersRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/auth", authRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 8080;

(async () => {
  await connectDB(process.env.MONGODB_URI);
  app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));
})();
