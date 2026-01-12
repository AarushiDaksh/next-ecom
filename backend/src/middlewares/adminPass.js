export function adminPass(req, res, next) {
  const pass = req.headers["x-admin-pass"];
  if (!process.env.ADMIN_PASS) return next(); // if not set, skip
  if (pass !== process.env.ADMIN_PASS) {
    return res.status(401).json({ message: "Invalid admin password" });
  }
  next();
}
