require("dotenv").config();

const express = require("express");
const path = require("path");
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// EJS is the view engine used to render the pages.
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve CSS, images and other static assets from the public folder.
app.use(express.static(path.join(__dirname, "public")));

// Register the product page routes.
app.use("/", productRoutes);

app.listen(PORT, () => {
  console.log(`The Brown Vanity server is running at http://localhost:${PORT}`);
});
