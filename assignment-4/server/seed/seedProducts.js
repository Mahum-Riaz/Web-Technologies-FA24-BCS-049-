const fs = require("fs");
const path = require("path");
const Product = require("../models/Product");

// Import the Assignment 3 catalogue once, into MongoDB.
module.exports = async function seedProducts() {
  const dataPath = path.join(__dirname, "products.json");
  const products = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  for (const product of products) {
    await Product.updateOne({ id: product.id }, { $set: product }, { upsert: true });
  }
  console.log(`Product catalogue ready (${products.length} products).`);
};
