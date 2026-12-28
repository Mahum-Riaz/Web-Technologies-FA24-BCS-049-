# The Brown Vanity — Assignment 4

**Course:** Web Technologies (CSC336)  
**Student:** Mahum Riaz  
**Registration:** FA24-BCS-049  
**Reference site:** same reference site as Assignment 2.

## Overview
Assignment 4 replaces the Assignment 3 `products.json` frontend fetch with a genuine Node.js/Express REST API backed by MongoDB. The same product catalogue, images and visual identity are retained. Users can register and log in; passwords are stored as bcrypt hashes, and a JWT protects order creation.

## Project structure
- `server/server.js` — Express app, middleware, API mounts and static frontend hosting.
- `server/config/db.js` — MongoDB connection.
- `server/models/` — Product, User and Order Mongoose schemas.
- `server/routes/` — product, authentication and order endpoints.
- `server/middleware/logger.js` — custom request logger.
- `server/middleware/auth.js` — JWT authentication middleware.
- `server/seed/seedProducts.js` — imports the original eight Assignment 3 products (seed data is kept inside `server/seed/products.json`) into MongoDB.
- `index.html`, `product.html`, `cart.html`, `checkout.html` — updated storefront pages.
- `login.html`, `register.html` — account pages.
- `script.js` — frontend fetch calls, cart, account forms and checkout.
- `images/` — original product images and logo.

## REST API
| Method | Endpoint | Purpose | Success status |
|---|---|---|---|
| GET | `/api/health` | API health check | 200 |
| GET | `/api/products` | List products from MongoDB | 200 |
| GET | `/api/products/:id` | Get one product by catalogue ID | 200 |
| POST | `/api/auth/register` | Create account and return JWT | 201 |
| POST | `/api/auth/login` | Verify credentials and return JWT | 200 |
| POST | `/api/orders` | Create an order for logged-in user | 201 |
| GET | `/api/orders/mine` | List current user's orders | 200 |

Errors use appropriate statuses including 400 (invalid input), 401 (missing/invalid token), 404 (missing product/route), 409 (duplicate email) and 500 (server error). `POST /api/orders` verifies product IDs and prices against MongoDB rather than trusting prices sent by the browser.

## Requirements
- Node.js 20.19 or newer (recommended for the installed Mongoose version).
- MongoDB Community Server running locally, or a MongoDB Atlas connection string.
- npm.

## Run locally
1. Open this `assignment-4` folder in VS Code.
2. Install packages: `npm install`.
3. Ensure MongoDB is running locally. The default database is `brown_vanity`.
4. Copy `.env.example` to `.env`, set `MONGODB_URI`, and replace `JWT_SECRET` with a long private random value. Do not commit `.env`.
5. Start the backend: `npm start`.
6. Open `http://localhost:5000`. The server seeds the eight catalogue products into MongoDB on startup and serves the frontend.
7. Test `http://localhost:5000/api/health`, then `http://localhost:5000/api/products`.

## Authentication and ordering
Register at `/register.html` or log in at `/login.html`. The API returns a JWT, which the browser stores in localStorage and sends as `Authorization: Bearer <token>`. Add products to the bag, open checkout, complete the contact fields, and submit while logged in. The order is stored in MongoDB and associated with the authenticated user. This is an academic demonstration; it does not process payments.

## Security notes
Passwords are hashed with bcryptjs (12 salt rounds) and excluded from normal user queries. JWT tokens expire after two hours. Never expose `.env` or commit secrets. For a production store, use HTTPS, secure cookies or a hardened token strategy, rate limiting, stricter validation, and a proper deployment secret.

## Evidence for completion PDF
Capture your own running browser screenshots: (1) `/api/products` showing JSON returned from MongoDB; (2) browser DevTools Network tab showing the successful `GET /api/products` request and 200 status; (3) successful registration/login; (4) checkout response showing a created order (201); and (5) the server terminal showing MongoDB connected and product seeding. Add these captures to `Completion_FA24-BCS-049.pdf`. Do not use mock screenshots: evidence must come from the locally running application.

## AI tools used
ChatGPT was used for implementation assistance, code drafting and explanations. The student should run the project, inspect the code, test the API and capture authentic screenshots before submission.
