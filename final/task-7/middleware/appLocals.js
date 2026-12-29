// Make cart count and one-time flash messages available to every EJS view.
function appLocals(req, res, next) {
  const cart = Array.isArray(req.session.cart) ? req.session.cart : [];

  res.locals.cartCount = cart.reduce(
    (total, item) => total + Number(item.qty || 0),
    0
  );

  // Read each flash queue once. The header displays these messages on this response.
  res.locals.flash = {
    success: req.flash("success"),
    error: req.flash("error")
  };

  next();
}

module.exports = appLocals;
