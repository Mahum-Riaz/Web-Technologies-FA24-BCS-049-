# The Brown Vanity — Lab Final (through Task 7)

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

## Task 7: Custom middleware
- `middleware/appLocals.js` runs after session and flash middleware and before the routes.
- It sets `res.locals.cartCount` to the total quantity of all products in the session cart.
- It reads success and error flash queues into `res.locals.flash`; the header displays each message once.
- `views/partials/header.ejs` displays the cart quantity badge and shared flash messages.
- `middleware/requestLogger.js` logs each request after the response finishes, including method, URL, status code and elapsed milliseconds.
- `requestLogger` is registered before static files and routes so it can log all incoming requests.
