const { Order } = require("../models");

exports.createOrder = async (req, res) => {
  try {
    const { user_id, total_amount } = req.body;
    if (!user_id || !total_amount) {
      return res.status(400).json({ error: "user_id and total_amount are required" });
    }

    const order = await Order.create({ user_id, total_amount });
    res.status(201).json(order);
  } catch (error) {
    console.error("❌ Create Order Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll();
    res.status(200).json(orders);
  } catch (error) {
    console.error("❌ Get Orders Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.status(200).json(order);
  } catch (error) {
    console.error("❌ Get Order Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

exports.updateOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ error: "Order not found" });

    await order.update(req.body);
    res.status(200).json(order);
  } catch (error) {
    console.error("❌ Update Order Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ error: "Order not found" });

    await order.destroy();
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    console.error("❌ Delete Order Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};
