const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Product = require("../models/Product");

// GET / - retrieve all products from MongoDB and render the shop.
router.get("/", async (req, res, next) => {
  try {
    const products = await Product.find();
    res.render("index", { products, successMessages: req.flash("success"), errorMessages: req.flash("error") });
  } catch (error) {
    next(error);
  }
});

// GET /products/:id - retrieve one product by its MongoDB document ID.
router.get("/products/:id", async (req, res, next) => {
  try {
    const productId = req.params.id;

    // Check the ID before querying so malformed IDs produce a clean 404.
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(404).render("404");
    }

    const product = await Product.findById(productId);

    // A well-formed ID can still refer to a document that does not exist.
    if (!product) {
      return res.status(404).render("404");
    }

    res.render("product", { product, successMessages: req.flash("success"), errorMessages: req.flash("error") });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
