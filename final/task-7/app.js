require("dotenv").config();

const express = require("express");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const requestLogger = require("./middleware/requestLogger");
const appLocals = require("./middleware/appLocals");

const app = express();
const PORT = process.env.PORT || 3000;

// EJS is the view engine used to render the pages.
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Log every request, including requests for static files.
app.use(requestLogger);

// Serve CSS, images and other static assets from the public folder.
app.use(express.static(path.join(__dirname, "public")));

// Parse regular HTML form submissions.
app.use(express.urlencoded({ extended: false }));

// Keep the cart on the server in the session. The browser receives only
// an httpOnly session cookie that expires after one hour.
app.use(
  session({
    secret: process.env.SESSION_SECRET || "development-only-change-this-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 1000
    }
  })
);

// Enable one-time success and error messages stored in the session.
app.use(flash());

// Set shared EJS locals after session and flash are available, before routes.
app.use(appLocals);

// Register routes after all middleware.
const cartRoutes = require("./routes/cartRoutes");
app.use("/", productRoutes);
app.use("/cart", cartRoutes);

// Catch every URL that did not match an earlier route.
app.use((req, res) => {
  res.status(404).render("404");
});

// Error-handling middleware must be registered last.
// It logs technical details on the server, but keeps them off the page.
app.use((error, req, res, next) => {
  console.error("Application error:", error);
  res.status(500).render("500");
});

// Connect to MongoDB before accepting requests.
async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`The Brown Vanity server is running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("The application could not start because the database connection failed.");
    process.exit(1);
  }
}

startServer();
