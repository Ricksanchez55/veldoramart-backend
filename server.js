const express = require("express");
const cors = require("cors");
const fs = require("fs");
const app = express();

app.use(cors());
app.use(express.json());

// Load products from a JSON file (easy to edit)
let products = JSON.parse(fs.readFileSync("products.json"));

// Endpoint to get products
app.get("/products", (req, res) => {
  res.json(products);
});

// Endpoint to save orders
app.post("/orders", (req, res) => {
  const order = req.body;
  const orders = JSON.parse(fs.readFileSync("orders.json"));
  orders.push(order);
  fs.writeFileSync("orders.json", JSON.stringify(orders, null, 2));
  console.log("New order received:", order);
  res.json({ message: "Order saved successfully!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
