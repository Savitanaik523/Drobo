const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = "ecommerce_secret_key";

/* ================= IN-MEMORY DATA ================= */

let users = [];
let products = [
  { id: 1, name: "Laptop", price: 750 },
  { id: 2, name: "Phone", price: 500 },
  { id: 3, name: "Headphones", price: 150 }
];

let carts = {}; // userId -> [productIds]

/* ================= AUTH MIDDLEWARE ================= */

function authenticate(req, res, next) {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ message: "Token required" });

  try {
    const decoded = jwt.verify(token, SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
}

/* ================= AUTH ROUTES ================= */

// Register
app.post("/api/register", async (req, res) => {
  const { username, password } = req.body;

  const existingUser = users.find(u => u.username === username);
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = {
    id: users.length + 1,
    username,
    password: hashedPassword
  };

  users.push(newUser);
  res.json({ message: "User registered successfully" });
});

// Login
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user.id }, SECRET);
  res.json({ token });
});

/* ================= PRODUCTS ================= */

app.get("/api/products", (req, res) => {
  res.json(products);
});

/* ================= CART ================= */

// Get cart
app.get("/api/cart", authenticate, (req, res) => {
  const cart = carts[req.userId] || [];
  res.json(cart);
});

// Add to cart
app.post("/api/cart/:productId", authenticate, (req, res) => {
  const productId = parseInt(req.params.productId);

  if (!carts[req.userId]) {
    carts[req.userId] = [];
  }

  carts[req.userId].push(productId);
  res.json({ message: "Product added to cart" });
});

// Remove from cart
app.delete("/api/cart/:productId", authenticate, (req, res) => {
  const productId = parseInt(req.params.productId);

  carts[req.userId] = (carts[req.userId] || []).filter(
    id => id !== productId
  );

  res.json({ message: "Product removed from cart" });
});

/* ================= START SERVER ================= */

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});