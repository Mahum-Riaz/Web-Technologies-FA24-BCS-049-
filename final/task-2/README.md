# The Brown Vanity — Web Technologies Lab Final

**Student:** Mahum Riaz  
**Registration:** FA24-BCS-049  
**Course:** Web Technologies (CSC336)

## Personal numbers
- N = 49
- P = (49 mod 5) + 8 = **12 products**
- Q = (49 mod 5) + 3 = **7 units per product**
- T = 49 x 100 = **Rs. 4,900**

## Task 1 — Express server and EJS views
- Configured Express and EJS in `app.js`.
- Converted the Assignment 2 listing and product pages into `views/index.ejs` and `views/product.ejs`.
- Extracted the shared header and footer into reusable EJS partials.
- Added `routes/productRoutes.js` for `GET /` and `GET /products/:id`.
- Task 1 uses the eight original Assignment 2 products from `data/products.js`. This temporary data source will be replaced by MongoDB in Task 3.
- Moved the stylesheet and image assets under `public/`.

## Task 2 — Mongoose model and seed script
- Added `config/db.js` to connect to MongoDB using `MONGO_URI` from `.env`.
- Updated `app.js` so the server starts only after a successful MongoDB connection. A connection failure is logged clearly and stops startup.
- Added `models/Product.js` with required, trimmed product names; non-negative prices and stock; required category validation; image and description fields; default stock of 10; and timestamps.
- Updated `seed.js` to clear the products collection and insert exactly 12 The Brown Vanity products. Running the seed script again replaces the previous records instead of creating duplicates.
- The home and product routes still use the Task 1 data source in this task. They will read from MongoDB in Task 3.

## Run the project
1. Create a `.env` file in this folder. Copy `.env.example` and set your own `MONGO_URI`.
2. Make sure your MongoDB server or MongoDB Atlas cluster is running and accessible.
3. Run `npm install`.
4. Run `npm run seed` to insert the 12 products.
5. Run `npm start`.
6. Open `http://localhost:3000`.

Required environment variables:
- `MONGO_URI` — MongoDB connection string.
- `PORT` — optional; defaults to `3000`.

## Routes
- `GET /` — renders the product listing using the Task 1 temporary data source.
- `GET /products/:id` — renders a product detail page using the Task 1 temporary data source.

## Files added or changed in Task 2
- `app.js`
- `config/db.js`
- `models/Product.js`
- `seed.js`
- `README.md`

## AI tools
- ChatGPT (OpenAI)
