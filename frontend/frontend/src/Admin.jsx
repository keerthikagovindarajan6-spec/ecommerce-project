import { useState } from "react";

function Admin({ setIsAdmin }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [products, setProducts] = useState([]);

  // LOAD PRODUCTS
  const loadProducts = async () => {
    const res = await fetch("http://localhost:5000/products");
    const data = await res.json();
    setProducts(data);
  };

  // ADD PRODUCT
  const addProduct = async () => {
    if (!name || !price) {
      alert("Enter product details");
      return;
    }

    await fetch("http://localhost:5000/admin/add-product", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, price }),
    });

    alert("Product Added ✅");

    setName("");
    setPrice("");

    loadProducts();
  };

  // DELETE PRODUCT
  const deleteProduct = async (id) => {
    await fetch(`http://localhost:5000/admin/delete-product/${id}`, {
      method: "DELETE",
    });

    loadProducts();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#fc466b,#3f5efb)",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      {/* TOP BAR */}
      <div
        style={{
          background: "rgba(255,255,255,0.2)",
          padding: "20px",
          borderRadius: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backdropFilter: "blur(10px)",
        }}
      >
        <h1 style={{ color: "white" }}>🛠 Admin Panel</h1>

        <button
          onClick={() => setIsAdmin(false)}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "10px",
            background: "#ff1744",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Back
        </button>
      </div>

      {/* ADD PRODUCT BOX */}
      <div
        style={{
          background: "white",
          marginTop: "30px",
          padding: "25px",
          borderRadius: "20px",
          boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
        }}
      >
        <h2>Add Product</h2>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "10px",
            borderRadius: "10px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            borderRadius: "10px",
            border: "1px solid #ccc",
          }}
        />

        <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
          <button
            onClick={addProduct}
            style={{
              flex: 1,
              padding: "12px",
              background: "linear-gradient(135deg,#00c853,#64dd17)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Add Product
          </button>

          <button
            onClick={loadProducts}
            style={{
              flex: 1,
              padding: "12px",
              background: "linear-gradient(135deg,#2979ff,#00b0ff)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Load Products
          </button>
        </div>
      </div>

      {/* PRODUCT LIST */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
            }}
          >
            <h2>{p.name}</h2>

            <h3 style={{ color: "green" }}>₹{p.price}</h3>

            <button
              onClick={() => deleteProduct(p.id)}
              style={{
                width: "100%",
                padding: "12px",
                background: "linear-gradient(135deg,#ff416c,#ff4b2b)",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
