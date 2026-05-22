const express = require("express");
const router = express.Router();

// dummy products (later MySQL replace)
const products = [
  { id: 1, name: "iPhone 15", price: 80000 },
  { id: 2, name: "Samsung S24", price: 90000 },
  { id: 3, name: "OnePlus 12", price: 60000 },
  { id: 4, name: "Realme GT", price: 30000 },
  { id: 5, name: "Vivo X100", price: 70000 },
];

// GET PRODUCTS
router.get("/", (req, res) => {
  res.json(products);
});

module.exports = router;
