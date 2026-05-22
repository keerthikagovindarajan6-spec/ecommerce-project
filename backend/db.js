const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "127.0.0.1", // IMPORTANT (not localhost)
  user: "root",
  password: "Kiruthika@2190",
  database: "ecommerce",
  port: 3307, // 🔥 THIS IS THE KEY FIX
});

module.exports = db;
