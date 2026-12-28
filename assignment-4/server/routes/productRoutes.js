const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

// GET /api/products — return the product collection from MongoDB.
router.get("/", async (req, res, next) => {
  try {
    const products = await Product.find().sort({ id: 1 }).select("-__v");
    return res.status(200).json(products);
  } catch (error) { next(error); }
});

// GET /api/products/:id — find one product using its catalogue ID.
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: "Product ID must be a positive number." });
    const product = await Product.findOne({ id }).select("-__v");
    if (!product) return res.status(404).json({ message: "Product not found." });
    return res.status(200).json(product);
  } catch (error) { next(error); }
});
module.exports = router;
