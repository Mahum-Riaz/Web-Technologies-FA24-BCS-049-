require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const products = [
  { name: "Velvet Matte Foundation", price: 3299, category: "Face", image: "picture1.jpg", description: "A smooth, soft-matte foundation selected for an even-looking base.", stock: 10 },
  { name: "Soft Focus Concealer", price: 1899, category: "Face", image: "picture2.jpg", description: "A lightweight concealer for a naturally perfected finish.", stock: 10 },
  { name: "Everyday Neutral Eyeshadow Palette", price: 2799, category: "Eyes", image: "picture3.jpg", description: "A versatile palette of wearable shades for day-to-evening looks.", stock: 10 },
  { name: "Satin Finish Lip Tint", price: 1699, category: "Lips", image: "picture4.jpg", description: "A comfortable lip tint that leaves a soft wash of colour.", stock: 10 },
  { name: "Rose Flush Blush", price: 2199, category: "Cheeks", image: "picture5.jpg", description: "A finely milled blush for a fresh, softly flushed finish.", stock: 10 },
  { name: "Precision Brow Pencil", price: 1299, category: "Eyes", image: "picture6.jpg", description: "A precise brow pencil for defining and filling sparse areas.", stock: 10 },
  { name: "Hydrating Lip Oil", price: 1999, category: "Lips", image: "picture7.jpg", description: "A glossy lip oil that adds shine and a comfortable feel.", stock: 10 },
  { name: "Silky Setting Powder", price: 2399, category: "Face", image: "picture8.jpg", description: "A finely textured setting powder to help soften shine.", stock: 10 },
  { name: "Dewy Cream Highlighter", price: 2499, category: "Cheeks", image: "picture5.jpg", description: "A blendable cream highlighter for a subtle luminous finish.", stock: 10 },
  { name: "Longwear Kajal Liner", price: 1499, category: "Eyes", image: "picture6.jpg", description: "A richly pigmented liner for defining the eyes with ease.", stock: 10 },
  { name: "Nourishing Lip Balm", price: 999, category: "Lips", image: "picture7.jpg", description: "An everyday balm designed to leave lips feeling comfortable.", stock: 10 },
  { name: "Gentle Daily Cleanser", price: 1899, category: "Skincare", image: "picture1.jpg", description: "A gentle daily cleanser to complete a considered skincare routine.", stock: 10 },
];

async function seedDatabase() {
  try {
    await connectDB();
    await Product.deleteMany({});
    const insertedProducts = await Product.insertMany(products);
    console.log(`Successfully seeded ${insertedProducts.length} products.`);
  } catch (error) {
    console.error("Product seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
