const express = require("express");
require("dotenv").config();
const jwt = require("jsonwebtoken");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const app = express();
app.use(express.json());

// ✅ Database connections
require("./config/postgres");
require("./config/mongo");
require("./models/product");

// ✅ Import routes
const userRoute = require("./routes/userroute");
const orderRoute = require("./routes/orderroute");
const productRoute = require("./routes/productroute");
const authRoute = require("./routes/authroute");

// ✅ JWT Middleware
const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ error: "No token provided" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = user;
    next();
  });
};

// ✅ Admin Middleware
const isAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin")
    return res.status(403).json({ error: "Access denied: Admins only" });
  next();
};

// ✅ Swagger setup
app.get("/swagger.json", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
console.log("📘 Swagger Docs available at: http://localhost:5000/api-docs");

// ✅ Routes
app.use("/api/auth", authRoute);
app.use("/api/users", verifyToken, userRoute);
app.use("/api/orders", verifyToken, orderRoute);
app.use("/api/products", verifyToken, productRoute);

// ✅ Example Admin route
app.get("/api/admin/dashboard", verifyToken, isAdmin, (req, res) => {
  res.json({ message: "Welcome to the admin dashboard" });
});

// ✅ Start server (only if not in test mode)
if (process.env.NODE_ENV !== "test") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
}

module.exports = app;
