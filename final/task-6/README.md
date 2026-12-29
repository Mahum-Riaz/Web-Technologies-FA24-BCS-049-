# The Brown Vanity — Lab Final (through Task 6)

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

## Task 6: Update and remove cart items
- `POST /cart/update/:id` updates an item's quantity.
- A quantity of 0 or less removes that item.
- Updates enforce the same maximum quantity Q and stock limit as Task 4.
- `POST /cart/remove/:id` removes one item.
- `POST /cart/clear` empties the session cart.
- `GET /cart` removes stale cart entries if their products have been deleted from MongoDB and displays a flash message.
