const db = require("../config/db");

const addProduct = (req, res) => {
  const { name, description, price, image, stock } = req.body;

  const sql =
    "INSERT INTO products (name, description, price, image, stock) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [name, description, price, image, stock], (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).json("Failed to add product");
    } else {
      res.status(201).json("Product Added Successfully");
    }
  });
};

const getProducts = (req, res) => {
  const sql = "SELECT * FROM products";

  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json("Failed to fetch products");
    } else {
      res.status(200).json(result);
    }
  });
};

const updateProduct = (req, res) => {
  const { id } = req.params;

  const { name, description, price, image, stock } = req.body;

  const sql =
    "UPDATE products SET name=?, description=?, price=?, image=?, stock=? WHERE id=?";

  db.query(sql, [name, description, price, image, stock, id], (err, result) => {
    if (err) {
      res.status(500).json("Failed to update product");
    } else {
      res.status(200).json("Product Updated Successfully");
    }
  });
};

const deleteProduct = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM products WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      res.status(500).json("Failed to delete product");
    } else {
      res.status(200).json("Product Deleted Successfully");
    }
  });
};

module.exports = {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct,
};
