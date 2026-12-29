require("dotenv").config();

const express = require("express");
const path = require("path");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// EJS is the view engine used to render the pages.
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve CSS, images and other static assets from the public folder.
app.use(express.static(path.join(__dirname, "public")));

// Register routes that read products from MongoDB.
app.use("/", productRoutes);

// Catch every URL that did not match an earlier route.
app.use((req, res) => {
  res.status(404).render("404");
});

// Error-handling middleware must be registered last.
// It logs technical details on the server, but keeps them off the page.
app.use((error, req, res, next) => {
  console.error("Application error:", error);
  res.status(500).render("500");
});

// Connect to MongoDB before accepting requests.
async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`The Brown Vanity server is running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("The application could not start because the database connection failed.");
    process.exit(1);
  }
}

startServer();
