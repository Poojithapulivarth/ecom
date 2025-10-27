const Product = require("../models/product");
console.log("📦 Product model loaded");

// Create a new product
exports.createProduct = async (req, res) => {
  try {
    const { name, category, price, stock } = req.body;
    if (!name || price == null) {
      return res.status(400).json({ error: "Name and price are required" });
    }

    const product = new Product({ name, category, price, stock });
    await product.save();

    res.status(201).json(product);
  } catch (error) {
    console.error("❌ Product Create Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    console.error("❌ Get All Products Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

// Get a single product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.status(200).json(product);
  } catch (error) {
    console.error("❌ Get Product Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

// Update a product
exports.updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) return res.status(404).json({ error: "Product not found" });
    res.status(200).json(updated);
  } catch (error) {
    console.error("❌ Update Product Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

// Delete a product
exports.deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Product not found" });
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("❌ Delete Product Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};
