const bcrypt = require("bcryptjs");
const { validateEmail, comparePassword } = require("../utils/validator");

describe("Email Validation", () => {
  test("should return true for valid email", () => {
    expect(validateEmail("test@example.com")).toBe(true);
  });

  test("should return false for invalid email", () => {
    expect(validateEmail("invalid-email")).toBe(false);
    expect(validateEmail("test@.com")).toBe(false);
    expect(validateEmail("test@domain")).toBe(false);
  });
});

describe("Password Comparison", () => {
  test("should return true for matching passwords", async () => {
    const password = "mypassword123";
    const hashed = await bcrypt.hash(password, 10);
    const result = await comparePassword(password, hashed);
    expect(result).toBe(true);
  });

  test("should return false for non-matching passwords", async () => {
    const password = "mypassword123";
    const hashed = await bcrypt.hash("otherpassword", 10);
    const result = await comparePassword(password, hashed);
    expect(result).toBe(false);
  });
});
