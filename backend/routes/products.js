const express = require("express");
const router = express.Router();
const db = require("../db");

// ADD PRODUCT
router.post("/add", (req, res) => {
  const { name, price, image, description } = req.body;

  const sql =
    "INSERT INTO products (name, price, image, description) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, price, image, description], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error",
        error: err,
      });
    }

    res.json({
      message: "Product added successfully",
      result,
    });
  });
});

// GET ALL PRODUCTS
router.get("/", (req, res) => {
  const sql = "SELECT * FROM products";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error",
        error: err,
      });
    }

    res.json(result);
  });
});

module.exports = router;
