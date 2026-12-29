# The Brown Vanity — Lab Final (through Task 5)

## Run the project
1. Copy `.env.example` to `.env`.
2. Set `MONGO_URI` and a private, long `SESSION_SECRET` in `.env`.
3. Run `npm install`.
4. Run `npm run seed` to insert the 12 products.
5. Run `npm start` and open `http://localhost:3000`.

## Personal numbers
- N = 49
- P = 12 products
- Q = 7 units per product
- T = Rs. 4,900 free-shipping threshold

## Task 5: Cart page
- `GET /cart` displays the session cart.
- All cart products are loaded together using one `Product.find({ _id: { $in: productIds } })` query.
- Each row displays product image, name, price, quantity and line total.
- Subtotal is calculated with `reduce()` on the server.
- Shipping is Rs. 200 below Rs. 4,900 and Free at or above Rs. 4,900.
- The page shows how much more is needed to unlock free shipping.
- An empty cart displays "Your cart is empty" and a link back to the shop.
