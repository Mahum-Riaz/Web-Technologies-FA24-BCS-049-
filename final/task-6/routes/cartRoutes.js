const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Product = require("../models/Product");

// This value is derived from registration number FA24-BCS-049:
// Q = (49 mod 5) + 3 = 7.
const MAX_PRODUCT_QTY = 7;

// GET /cart - load products with one $in query and discard deleted products.
router.get("/", async (req, res, next) => {
  try {
    let cartItems = Array.isArray(req.session.cart) ? req.session.cart : [];

    if (cartItems.length === 0) {
      return renderCart(res, req, [], 0);
    }

    const productIds = cartItems.map((item) => item.productId);

    // One query retrieves every product currently represented in the cart.
    const products = await Product.find({ _id: { $in: productIds } });

    const foundIds = new Set(products.map((product) => product._id.toString()));
    const missingItems = cartItems.filter((item) => !foundIds.has(item.productId));

    // Remove cart entries whose products have been deleted from MongoDB.
    if (missingItems.length > 0) {
      req.session.cart = cartItems.filter((item) => foundIds.has(item.productId));
      req.flash(
        "error",
        "One or more products were no longer available and have been removed from your cart."
      );
      cartItems = req.session.cart;
    }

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

    const subtotal = items.reduce(
      (total, item) => total + item.lineTotal,
      0
    );

    renderCart(res, req, items, subtotal);
  } catch (error) {
    next(error);
  }
});

// Shared server-side totals and render logic for the cart page.
function renderCart(res, req, items, subtotal) {
  const freeShippingThreshold = 4900;
  const shipping = subtotal >= freeShippingThreshold ? 0 : 200;
  const grandTotal = subtotal + shipping;
  const amountUntilFreeShipping = Math.max(freeShippingThreshold - subtotal, 0);

  return res.render("cart", {
    items,
    subtotal,
    shipping,
    grandTotal,
    freeShippingThreshold,
    amountUntilFreeShipping,
    successMessages: req.flash("success"),
    errorMessages: req.flash("error")
  });
}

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

// POST /cart/update/:id - update quantity or remove when quantity is 0 or less.
router.post("/update/:id", async (req, res, next) => {
  try {
    const productId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      req.flash("error", "Product not found.");
      return res.redirect("/cart");
    }

    const cart = Array.isArray(req.session.cart) ? req.session.cart : [];
    const cartEntry = cart.find((item) => item.productId === productId);

    if (!cartEntry) {
      req.flash("error", "That product is not in your cart.");
      return res.redirect("/cart");
    }

    const requestedQty = Number.parseInt(req.body.quantity, 10);

    if (!Number.isInteger(requestedQty)) {
      req.flash("error", "Please enter a valid quantity.");
      return res.redirect("/cart");
    }

    // A quantity of zero or less removes the item.
    if (requestedQty <= 0) {
      req.session.cart = cart.filter((item) => item.productId !== productId);
      req.flash("success", "Product removed from your cart.");
      return res.redirect("/cart");
    }

    const product = await Product.findById(productId);

    if (!product) {
      req.session.cart = cart.filter((item) => item.productId !== productId);
      req.flash("error", "This product is no longer available and was removed from your cart.");
      return res.redirect("/cart");
    }

    const allowedQty = Math.min(MAX_PRODUCT_QTY, product.stock);

    if (requestedQty > allowedQty) {
      req.flash(
        "error",
        `You can keep up to ${allowedQty} of ${product.name} (the limit is ${MAX_PRODUCT_QTY} per product and stock is ${product.stock}).`
      );
      return res.redirect("/cart");
    }

    cartEntry.qty = requestedQty;
    req.session.cart = cart;
    req.flash("success", `${product.name} quantity updated.`);
    return res.redirect("/cart");
  } catch (error) {
    next(error);
  }
});

// POST /cart/remove/:id - remove one product from the session cart.
router.post("/remove/:id", (req, res) => {
  const productId = req.params.id;
  const cart = Array.isArray(req.session.cart) ? req.session.cart : [];
  const wasPresent = cart.some((item) => item.productId === productId);

  req.session.cart = cart.filter((item) => item.productId !== productId);

  if (wasPresent) {
    req.flash("success", "Product removed from your cart.");
  } else {
    req.flash("error", "That product was not in your cart.");
  }

  return res.redirect("/cart");
});

// POST /cart/clear - empty the entire session cart.
router.post("/clear", (req, res) => {
  req.session.cart = [];
  req.flash("success", "Your cart has been cleared.");
  return res.redirect("/cart");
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
