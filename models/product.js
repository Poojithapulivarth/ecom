const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  stock: Number,
  reviews: [
    {
      user: String,
      rating: Number,
      comment: String,
    },
  ],
});

module.exports = mongoose.model("Product", ProductSchema);
