const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));   // Serve your frontend

// In-memory data
let users = [{ username: "admin", password: "1234" }];
let orders = [];
let cart = [];

// Menu items (you can expand this)
const menu = [
  { id: 1, name: "Dumplings", price: 50, image: "Dumplings.jpg" },
  { id: 2, name: "Brownies", price: 80, image: "Brownies.jpg" },
  { id: 3, name: "Cookies", price: 40, image: "Cookies.jpg" },
  { id: 4, name: "Fries", price: 90, image: "Fries.jpg" },
  { id: 5, name: "Chicken Fries", price: 70, image: "Chicken Fries.jpg" },
  { id: 6, name: "Whopper", price: 99, image: "Whopper.jpg" },
];

// Routes
app.get('/api/menu', (req, res) => res.json(menu));

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    res.json({ success: true, user: { username } });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

app.get('/api/cart', (req, res) => res.json(cart));

app.post('/api/cart', (req, res) => {
  const { item } = req.body;
  cart.push(item);
  res.json({ success: true, cart });
});

app.delete('/api/cart/:id', (req, res) => {
  cart = cart.filter(item => item.id !== parseInt(req.params.id));
  res.json({ success: true, cart });
});

app.post('/api/order', (req, res) => {
  const order = {
    id: 'BK' + Date.now(),
    items: [...cart],
    total: cart.reduce((sum, item) => sum + item.price, 0) + 2.99,
    status: "Confirmed",
    driver: "ALRICH JAY S. TAPOC",
    vehicle: "Honda Civic (Yellow)",
    estimatedTime: "25 minutes"
  };
  
  orders.push(order);
  cart = []; // Clear cart after order
  res.json({ success: true, order });
});

app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  res.json(order || { error: "Order not found" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});