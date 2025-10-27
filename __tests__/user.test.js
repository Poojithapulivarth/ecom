const request = require("supertest");
const app = require("../app");
const { sequelize } = require("../models");

let token;

beforeAll(async () => {
  await sequelize.authenticate();

  // Login to get token
  const loginRes = await request(app)
    .post("/api/auth/login")
    .send({ email: "admin@example.com", password: "123456" });
  token = loginRes.body.token;
});

afterAll(async () => {
  await sequelize.close();
});

describe("👤 User API Integration Tests", () => {
  let userId;

  test("✅ Create a new user", async () => {
    const res = await request(app)
      .post("/api/users")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "User Test",
        email: "usertest@example.com",
        password: "password123",
        role: "user",
      });
    expect(res.statusCode).toBe(201);
    userId = res.body.id;
  });

  test("✅ Get all users", async () => {
    const res = await request(app)
      .get("/api/users")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("✅ Get user by ID", async () => {
    const res = await request(app)
      .get(`/api/users/${userId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("email");
  });

  test("✅ Update user", async () => {
    const res = await request(app)
      .put(`/api/users/${userId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "Updated User" });
    expect(res.statusCode).toBe(200);
  });

  test("✅ Delete user", async () => {
    const res = await request(app)
      .delete(`/api/users/${userId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
  });
});
