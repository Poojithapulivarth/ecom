// utils/validators.js
const bcrypt = require("bcryptjs");

// ✅ Validate email format
function validateEmail(email) {
  // Simple regex to check email structure
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ✅ Compare password using bcrypt
async function comparePassword(plainPassword, hashedPassword) {
  return await bcrypt.compare(plainPassword, hashedPassword);
}

module.exports = { validateEmail, comparePassword };
