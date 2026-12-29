# The Brown Vanity: Web Technologies Lab Final

- **Name:** Mahum Riaz
- **Roll number:** FA24-BCS-049
- **N** = 49, **P** = 12 products, **Q** = 7 per product, **T** = Rs. 4,900

## How to run
1. Copy `.env.example` to `.env` and set:
   - `MONGO_URI`: MongoDB connection string
   - `SESSION_SECRET`: a long random string
   - `PORT`: optional, defaults to 3000
2. `npm install`
3. `npm run seed` (inserts 12 products)
4. `npm start`, then open http://localhost:3000

## Routes
| Route | What it does |
|---|---|
| `GET /` | Lists all products from MongoDB |
| `GET /products/:id` | Shows one product, or a styled 404 |
| `GET /cart` | Shows the cart, totals and shipping |
| `POST /cart/add/:id` | Adds a product to the session cart |
| `POST /cart/update/:id` | Changes a quantity; 0 or less removes the item |
| `POST /cart/remove/:id` | Removes one item |
| `POST /cart/clear` | Empties the cart |

Unknown URLs show the 404 page. Server errors show a generic 500 page.

## Files added or changed
- `app.js`: server, static files, session, middleware, error handlers
- `package.json`, `package-lock.json`: dependencies and scripts
- `.env.example`, `.gitignore`: environment template and ignored files
- `config/db.js`: MongoDB connection
- `models/Product.js`: product schema
- `seed.js`: seed script
- `data/products.js`: temporary Task 1 data, no longer used
- `routes/productRoutes.js`, `routes/cartRoutes.js`: routes
- `middleware/appLocals.js`, `middleware/requestLogger.js`: custom middleware
- `views/index.ejs`, `views/product.ejs`, `views/cart.ejs`, `views/404.ejs`, `views/500.ejs`: pages
- `views/partials/header.ejs`, `views/partials/footer.ejs`: shared partials
- `views/partials/flash-messages.ejs`: earlier flash partial, replaced by the header
- `public/css/style.css`, `public/images/`: moved and extended styling and images
- `README.md`, `FA24-BCS-049-final.pdf`: documentation

## AI tools used
ChatGPT (OpenAI) and Claude (Anthropic)
