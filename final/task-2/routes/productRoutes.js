const express = require("express");
const router = express.Router();

const products = require("../data/products");

// GET / - render the product listing page.
router.get("/", (req, res) => {
  res.render("index", { products });
});

// GET /products/:id - render one product's detail page.
router.get("/products/:id", (req, res) => {
  const product = products.find((item) => item.id === req.params.id);

  if (!product) {
    return res.status(404).send("Product not found");
  }

  res.render("product", { product });
});

module.exports = router;
