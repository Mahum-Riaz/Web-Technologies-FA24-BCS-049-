const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Product = require("../models/Product");

// This value is derived from registration number FA24-BCS-049:
// Q = (49 mod 5) + 3 = 7.
const MAX_PRODUCT_QTY = 7;

// GET /cart - load all cart products in one MongoDB query using $in.
router.get("/", async (req, res, next) => {
  try {
    const cartItems = Array.isArray(req.session.cart) ? req.session.cart : [];

    if (cartItems.length === 0) {
      return res.render("cart", {
        items: [],
        subtotal: 0,
        shipping: 0,
        grandTotal: 0,
        freeShippingThreshold: 4900,
        amountUntilFreeShipping: 4900,
        successMessages: req.flash("success"),
        errorMessages: req.flash("error")
      });
    }

    const productIds = cartItems.map((item) => item.productId);

    // This is the single database query for all products in the cart.
    const products = await Product.find({ _id: { $in: productIds } });

    // Match each database product with its quantity stored in the session.
    const items = products.map((product) => {
      const cartEntry = cartItems.find(
        (item) => item.productId === product._id.toString()
      );

      return {
        product,
        quantity: cartEntry ? cartEntry.qty : 0,
        lineTotal: Number(product.price) * (cartEntry ? cartEntry.qty : 0)
      };
    });

    // Array reduce calculates the subtotal on the server.
    const subtotal = items.reduce(
      (total, item) => total + item.lineTotal,
      0
    );

    // Personal free-shipping threshold: T = 49 * 100 = Rs. 4,900.
    const freeShippingThreshold = 4900;
    const shipping = subtotal >= freeShippingThreshold ? 0 : 200;
    const grandTotal = subtotal + shipping;
    const amountUntilFreeShipping = Math.max(
      freeShippingThreshold - subtotal,
      0
    );

    res.render("cart", {
      items,
      subtotal,
      shipping,
      grandTotal,
      freeShippingThreshold,
      amountUntilFreeShipping,
      successMessages: req.flash("success"),
      errorMessages: req.flash("error")
    });
  } catch (error) {
    next(error);
  }
});

// POST /cart/add/:id - add a product to the server-side session cart.
router.post("/add/:id", async (req, res, next) => {
  try {
    const productId = req.params.id;

    // Reject malformed MongoDB IDs before querying the database.
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      req.flash("error", "Product not found.");
      return redirectBack(req, res);
    }

    const product = await Product.findById(productId);

    if (!product) {
      req.flash("error", "Product not found.");
      return redirectBack(req, res);
    }

    if (product.stock <= 0) {
      req.flash("error", `${product.name} is out of stock.`);
      return redirectBack(req, res);
    }

    const requestedQty = req.body.quantity === undefined
      ? 1
      : Number.parseInt(req.body.quantity, 10);

    if (!Number.isInteger(requestedQty) || requestedQty < 1) {
      req.flash("error", "Please choose a valid quantity.");
      return redirectBack(req, res);
    }

    // Each session cart entry has exactly { productId, qty }.
    if (!Array.isArray(req.session.cart)) {
      req.session.cart = [];
    }

    const existingItem = req.session.cart.find(
      (item) => item.productId === productId
    );
    const currentQty = existingItem ? existingItem.qty : 0;
    const newQty = currentQty + requestedQty;
    const allowedQty = Math.min(MAX_PRODUCT_QTY, product.stock);

    // Do not partially add an item when either limit would be exceeded.
    if (newQty > allowedQty) {
      req.flash(
        "error",
        `You can add up to ${allowedQty} of ${product.name} (the limit is ${MAX_PRODUCT_QTY} per product and stock is ${product.stock}).`
      );
      return redirectBack(req, res);
    }

    if (existingItem) {
      existingItem.qty = newQty;
    } else {
      req.session.cart.push({ productId, qty: requestedQty });
    }

    req.flash("success", `${product.name} added to cart`);
    return redirectBack(req, res);
  } catch (error) {
    next(error);
  }
});

// Keep redirects on this site; fall back to the shop if no local referrer exists.
function redirectBack(req, res) {
  const referer = req.get("referer");
  const localOrigin = `${req.protocol}://${req.get("host")}`;

  if (referer && referer.startsWith(localOrigin)) {
    return res.redirect(referer);
  }
  return res.redirect("/");
}

module.exports = router;
