const request = require("supertest");
const app = require("../app");
const { sequelize, User } = require("../models");
const mongoose = require("mongoose");

// Load all Mongoose models manually
require("../models/product");

describe("🧠 Database & Auth Tests", () => {
  beforeAll(async () => {
    // ✅ Connect to both databases
    await sequelize.authenticate();
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGO_URI);
    }

    // Detect models
    const sequelizeModels = Object.keys(sequelize.models);
    const mongooseModels = mongoose.modelNames();

    console.log("🧠 Loaded Models:", [
      "sequelize",
      "Sequelize",
      ...sequelizeModels,
      ...mongooseModels,
    ]);
    console.log("🔍 User Model Exists?", !!sequelize.models.User);
    console.log("🔍 Product Model Exists?", mongooseModels.includes("Product"));
  });

  test("✅ Should load databases successfully", async () => {
    expect(sequelize).toBeDefined();
    expect(mongoose.connection.readyState).toBe(1);
  });
});

describe("🔐 Authentication API Integration Tests", () => {
  let token; // store token globally

  beforeAll(async () => {
    await sequelize.authenticate();

    // Remove old test user (if exists)
    await User.destroy({ where: { email: "testuser@example.com" } });

    // Ensure admin exists (ignore if already created)
    await request(app).post("/api/auth/register").send({
      name: "Admin",
      email: "admin@example.com",
      password: "123456",
      role: "admin",
    });
  });

  afterAll(async () => {
    // ✅ Close DB connections cleanly
    await mongoose.connection.close();
    await sequelize.close();
  });

  test("✅ Register new user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "testuser@example.com",
        password: "password123",
      });

    expect([200, 201]).toContain(res.statusCode);
    expect(res.body.user).toHaveProperty("id");
  });

  test("✅ Login existing user and get token", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "testuser@example.com",
        password: "password123",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
    token = res.body.token;
  });

  test("🚫 Access admin dashboard with non-admin user", async () => {
    const res = await request(app)
      .get("/api/admin/dashboard")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(403);
    expect(res.body.error).toBe("Access denied: Admins only");
  });

  test("✅ Access admin dashboard with admin token", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "admin@example.com",
        password: "123456",
      });

    const adminToken = res.body.token;

    const dashboardRes = await request(app)
      .get("/api/admin/dashboard")
      .set("Authorization", `Bearer ${adminToken}`);

    expect(dashboardRes.statusCode).toBe(200);
    expect(dashboardRes.body.message).toContain("Welcome to the admin dashboard");
  });
});
