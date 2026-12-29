# The Brown Vanity — Lab Final (through Task 4)

## Run the project
1. Copy `.env.example` to `.env`.
2. Set `MONGO_URI` and a private, long `SESSION_SECRET` in `.env`.
3. Run `npm install`.
4. Run `npm run seed` to insert the 12 products.
5. Run `npm start` and open `http://localhost:3000`.

## Task 4: Sessions and Add to Cart
- Uses `express-session` and `connect-flash`.
- The cart is stored on the server in `req.session.cart` as `{ productId, qty }` entries.
- The session cookie is `httpOnly`, `SameSite=Lax`, and expires after one hour.
- Product cards submit `POST /cart/add/:id` with quantity 1.
- Product detail pages submit the same POST route with the selected quantity.
- The route checks the product ID, existence, stock, and the personal quantity limit Q = 7.
- An addition that exceeds the stock or quantity limit is rejected completely.
- Success and error messages are shown once after the redirect.

## Important
Do not commit `.env` or `node_modules`. Commit `.env.example`.
