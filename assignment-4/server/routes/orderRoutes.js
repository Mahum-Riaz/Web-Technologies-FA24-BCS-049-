const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");
const auth = require("../middleware/auth");
const router = express.Router();

// POST /api/orders — only authenticated users may place an order.
router.post("/", auth, async (req, res, next) => {
  try {
    const { items, customer } = req.body;
    if (!customer || !customer.name || !customer.email || !customer.phone || !customer.address) return res.status(400).json({ message: "Complete customer contact and delivery details are required." });
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: "The cart must contain at least one item." });
    const verifiedItems = [];
    for (const item of items) {
      const id = Number(item.id);
      const quantity = Number(item.quantity);
      if (!Number.isInteger(id) || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) return res.status(400).json({ message: "Each cart item needs a valid product ID and quantity (1–99)." });
      const product = await Product.findOne({ id });
      if (!product) return res.status(404).json({ message: `Product ${id} was not found.` });
      verifiedItems.push({ product: product._id, name: product.name, price: product.price, quantity });
    }
    const total = verifiedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await Order.create({ user: req.user._id, items: verifiedItems, customer, total });
    return res.status(201).json({ message: "Order created successfully.", order });
  } catch (error) { next(error); }
});

// GET /api/orders/mine — demonstrate another protected endpoint.
router.get("/mine", auth, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json(orders);
  } catch (error) { next(error); }
});
module.exports = router;
