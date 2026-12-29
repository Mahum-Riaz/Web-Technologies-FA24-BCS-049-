# The Brown Vanity — Web Technologies Lab Final (Task 3)

**Student:** Mahum Riaz  
**Registration:** FA24-BCS-049  
**Course:** Web Technologies (CSC336)

## Personal numbers
- N = 49
- P = (49 mod 5) + 8 = **12 products**
- Q = (49 mod 5) + 3 = **7 units per product**
- T = 49 x 100 = **Rs. 4,900**

## What is included
This folder carries forward Tasks 1 and 2 and adds Task 3: products are now read from MongoDB rather than the temporary JavaScript array.

### Task 1 — Express server and EJS views
- Express serves the site and uses EJS for page rendering.
- The Assignment 2 homepage and product page were converted to EJS.
- Shared header and footer are included from `views/partials/`.
- CSS and images are served from `public/`.

### Task 2 — Mongoose model and seed script
- `config/db.js` connects to MongoDB using `MONGO_URI`.
- `models/Product.js` defines the product schema and validation.
- `seed.js` clears the existing collection and inserts exactly 12 products.
- The seed operation can be repeated without creating duplicate records.

### Task 3 — Show products from the database
- `GET /` uses `Product.find()` to retrieve products from MongoDB.
- `views/index.ejs` loops through the returned products to create product cards. Each card links to `/products/:id` using the MongoDB document ID.
- Prices are displayed with two decimal places. If the collection is empty, the page displays **No products available** instead of the product grid.
- `GET /products/:id` validates the supplied ID and uses `Product.findById()` to retrieve one product.
- The product page displays its name, price, category, description, and either **In stock** or **Out of stock**.
- Invalid IDs and valid IDs with no matching document show the styled **Product not found** page with HTTP status 404.
- Unknown URLs are handled by a catch-all 404 route.
- A four-parameter error middleware is registered last. It logs errors on the server and displays a generic styled 500 page without exposing technical details.

## Run the project
1. Copy `.env.example` to `.env`.
2. Set `MONGO_URI` to your own MongoDB connection string.
3. Make sure the MongoDB server or Atlas cluster is running and accessible.
4. Run `npm install`.
5. Run `npm run seed` to insert the 12 products.
6. Run `npm start`.
7. Open `http://localhost:3000`.

Required environment variables:
- `MONGO_URI` — MongoDB connection string.
- `PORT` — optional; defaults to `3000`.

## Routes
- `GET /` — displays all products retrieved from MongoDB.
- `GET /products/:id` — displays one product retrieved by its MongoDB document ID.
- All other URLs — display the styled 404 page.

## Files added or changed for Task 3
- `app.js`
- `routes/productRoutes.js`
- `views/index.ejs`
- `views/product.ejs`
- `views/404.ejs` (new)
- `views/500.ejs` (new)
- `public/css/style.css`
- `README.md`

## AI tools
- ChatGPT (OpenAI)
