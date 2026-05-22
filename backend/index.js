const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🛒 PRODUCTS DATA
let products = [
  { id: 1, name: "iPhone 15", price: 80000 },
  { id: 2, name: "Samsung S24", price: 90000 },
  { id: 3, name: "OnePlus 12", price: 60000 },
  { id: 4, name: "Realme GT", price: 30000 },
  { id: 5, name: "Vivo X100", price: 70000 },
];

// 📦 GET PRODUCTS
app.get("/products", (req, res) => {
  res.json(products);
});

// ➕ ADD PRODUCT (ADMIN)
app.post("/admin/add-product", (req, res) => {
  const { name, price } = req.body;

  const newProduct = {
    id: products.length + 1,
    name,
    price,
  };

  products.push(newProduct);

  res.json({ message: "Product added", newProduct });
});

// ❌ DELETE PRODUCT (ADMIN)
app.delete("/admin/delete-product/:id", (req, res) => {
  const id = parseInt(req.params.id);
  products = products.filter((p) => p.id !== id);

  res.json({ message: "Deleted" });
});

// 🔐 LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email && password) {
    res.json({ token: "demo-token" });
  } else {
    res.status(400).json({ message: "Invalid login" });
  }
});

app.listen(5000, () => {
  console.log("Server running on 5000");
});
