const request = require("supertest");
const app = require("../app");
const mongoose = require("mongoose");

describe("🧪 Product API Tests", () => {
  let token;
  let createdProductId;

  beforeAll(async () => {
    // Ensure admin user exists and get token
    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({
        email: "admin@example.com",
        password: "123456",
      });

    token = loginRes.body.token;
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  test("✅ Create product", async () => {
    const res = await request(app)
      .post("/api/products")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Laptop",
        category: "Electronics",
        price: 1200,
        stock: 10,
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("_id");
    createdProductId = res.body._id;
  });

  test("✅ Get all products", async () => {
    const res = await request(app)
      .get("/api/products")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("✅ Get product by ID", async () => {
    const res = await request(app)
      .get(`/api/products/${createdProductId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("_id", createdProductId);
  });

  test("✅ Update product", async () => {
    const res = await request(app)
      .put(`/api/products/${createdProductId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ price: 1300 });

    expect(res.statusCode).toBe(200);
    expect(res.body.price).toBe(1300);
  });

  test("✅ Delete product", async () => {
    const res = await request(app)
      .delete(`/api/products/${createdProductId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message", "Product deleted successfully");
  });
});
