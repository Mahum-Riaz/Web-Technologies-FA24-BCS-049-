const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve the HTML page and its static files.
app.use(express.static(path.join(__dirname, "public")));

// The lab's single API endpoint.
const products = [
  { id: 1, name: "Lipstick", price: 1200, category: "Makeup" },
  { id: 2, name: "Foundation", price: 2500, category: "Makeup" },
  { id: 3, name: "Mascara", price: 950, category: "Makeup" },
  { id: 4, name: "Face Powder", price: 1500, category: "Makeup" },
  { id: 5, name: "Sunscreen", price: 1800, category: "Skincare" },
  { id: 6, name: "Makeup Brush Set", price: 2200, category: "Tools" }
];

app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log(`Products API: http://localhost:${PORT}/api/products`);
});
