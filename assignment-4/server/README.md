# Backend setup note

This backend expects MongoDB (local Community Server or MongoDB Atlas). Configure `MONGODB_URI`, `JWT_SECRET` and optional `PORT` in the project-root `.env` file. From the project root run `npm install` and `npm start`. The Express server connects to MongoDB, seeds the eight products from the `server/seed/products.json` if needed (upserting by numeric catalogue ID), and serves the frontend at `http://localhost:5000`.
