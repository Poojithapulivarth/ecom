const request = require("supertest");
const app = require("../app");
const { sequelize } = require("../models");

let token;

beforeAll(async () => {
  await sequelize.authenticate();

  const loginRes = await request(app)
    .post("/api/auth/login")
    .send({ email: "admin@example.com", password: "123456" });
  token = loginRes.body.token;
});

afterAll(async () => {
  await sequelize.close();
});

describe("📦 Order API Integration Tests", () => {
  let orderId;

  test("✅ Create new order", async () => {
    const res = await request(app)
      .post("/api/orders")
      .set("Authorization", `Bearer ${token}`)
      .send({
        user_id: 1,
        total_amount: 500,
      });
    expect(res.statusCode).toBe(201);
    orderId = res.body.id;
  });

  test("✅ Get all orders", async () => {
    const res = await request(app)
      .get("/api/orders")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
  });

  test("✅ Get order by ID", async () => {
    const res = await request(app)
      .get(`/api/orders/${orderId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
  });

  test("✅ Update order", async () => {
    const res = await request(app)
      .put(`/api/orders/${orderId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ total_amount: 600 });
    expect(res.statusCode).toBe(200);
  });

  test("✅ Delete order", async () => {
    const res = await request(app)
      .delete(`/api/orders/${orderId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
  });
});
