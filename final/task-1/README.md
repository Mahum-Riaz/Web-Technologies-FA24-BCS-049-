# The Brown Vanity — Lab Final (Task 1)

**Student:** Mahum Riaz  
**Registration:** FA24-BCS-049  
**Course:** Web Technologies (CSC336)

## Personal numbers
- N = 49
- P = (49 mod 5) + 8 = 12 products
- Q = (49 mod 5) + 3 = 7 units per product
- T = 49 x 100 = Rs. 4,900

## Task 1 — Express server and EJS views
- Added `app.js` to configure Express, EJS, static-file serving and the application routes.
- Converted the Assignment 2 listing and product pages into `views/index.ejs` and `views/product.ejs`.
- Extracted the shared navigation/header and footer into EJS partials used by both pages.
- Added `routes/productRoutes.js` for `GET /` and `GET /products/:id`.
- Task 1 temporarily reads the eight Assignment 2 products from `data/products.js`. This temporary data source will be replaced by MongoDB in Task 3.
- Added `public/css/style.css`; static assets are served from `public/`.

## Run
1. Copy the original Assignment 2 `images/` folder into `public/images/`.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Run `npm run seed` (the actual MongoDB seed implementation is Task 2).
5. Run `npm start`.
6. Open `http://localhost:3000`.

## Routes
- `GET /` — renders the product listing.
- `GET /products/:id` — renders the selected product detail page.

## Files added or changed
- `.env.example`
- `.gitignore`
- `README.md`
- `app.js`
- `data/products.js`
- `package.json`
- `public/css/style.css`
- `routes/productRoutes.js`
- `seed.js`
- `views/index.ejs`
- `views/product.ejs`
- `views/partials/header.ejs`
- `views/partials/footer.ejs`

## AI tools
- ChatGPT (OpenAI)
