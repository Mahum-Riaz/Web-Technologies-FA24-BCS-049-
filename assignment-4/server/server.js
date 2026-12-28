const express = require("express");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });
const connectDB = require("./config/db");
const logger = require("./middleware/logger");
const seedProducts = require("./seed/seedProducts");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
app.use(express.json());
app.use(logger);
app.use(express.static(path.join(__dirname, ".."))); // Serve the updated frontend from this project folder.
app.get("/api/health", (req, res) => res.status(200).json({ message: "The Brown Vanity API is running." }));
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

app.use((req, res) => res.status(404).json({ message: "Route not found." }));
app.use((error, req, res, next) => {
  console.error("API error:", error);
  if (error.code === 11000) return res.status(409).json({ message: "A record with this value already exists." });
  return res.status(500).json({ message: "An unexpected server error occurred." });
});

const PORT = process.env.PORT || 5000;
async function startServer() {
  try {
    if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is missing from the .env file.");
    await connectDB();
    await seedProducts();
    app.listen(PORT, () => console.log(`The Brown Vanity is running at http://localhost:${PORT}`));
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}
startServer();
