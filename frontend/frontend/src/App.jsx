import { useState, useEffect } from "react";
import Login from "./Login";
import Admin from "./Admin";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);

  // LOAD PRODUCTS
  useEffect(() => {
    if (isLoggedIn && !isAdmin) {
      fetch("http://localhost:5000/products")
        .then((res) => res.json())
        .then((data) => setProducts(data));
    }
  }, [isLoggedIn, isAdmin]);

  // ADD CART
  const addToCart = (p) => {
    setCart([...cart, p]);
  };

  // REMOVE CART
  const removeFromCart = (id) => {
    setCart(cart.filter((c) => c.id !== id));
  };

  // TOTAL
  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  // LOGIN PAGE
  if (!isLoggedIn) {
    return <Login setIsLoggedIn={setIsLoggedIn} />;
  }

  // ADMIN PAGE
  if (isAdmin) {
    return <Admin setIsAdmin={setIsAdmin} />;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: "Arial",
        background: "linear-gradient(135deg,#667eea,#764ba2,#ff6a00)",
        paddingBottom: "50px",
      }}
    >
      {/* NAVBAR */}
      <div
        style={{
          background: "rgba(0,0,0,0.8)",
          color: "white",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        }}
      >
        <h2>🛒 MyShop</h2>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={() => setIsAdmin(true)}
            style={{
              padding: "10px 15px",
              background: "#ffd700",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Admin
          </button>

          <button
            onClick={() => setShowCheckout(true)}
            style={{
              padding: "10px 15px",
              background: "#00c853",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Cart ({cart.length})
          </button>

          <button
            onClick={() => setIsLoggedIn(false)}
            style={{
              padding: "10px 15px",
              background: "#ff1744",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* TITLE */}
      <h1
        style={{
          textAlign: "center",
          color: "white",
          marginTop: "30px",
        }}
      >
        🔥 Latest Products
      </h1>

      {/* PRODUCTS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "25px",
          padding: "30px",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "25px",
              textAlign: "center",
              boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
              transition: "0.3s",
            }}
          >
            <h2 style={{ color: "#333" }}>{p.name}</h2>

            <h1 style={{ color: "#00c853" }}>₹{p.price}</h1>

            <button
              onClick={() => addToCart(p)}
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "10px",
                background: "linear-gradient(135deg,#00c6ff,#0072ff)",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Add to Cart
            </button>

            <button
              onClick={() => removeFromCart(p.id)}
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "10px",
                background: "linear-gradient(135deg,#434343,#000000)",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* CHECKOUT */}
      {showCheckout && (
        <div
          style={{
            background: "white",
            width: "80%",
            margin: "20px auto",
            padding: "30px",
            borderRadius: "20px",
          }}
        >
          <h1>🧾 Checkout</h1>

          {cart.length === 0 ? (
            <p>Cart is empty</p>
          ) : (
            <>
              {cart.map((c, i) => (
                <div key={i} style={{ marginBottom: "10px" }}>
                  {c.name} - ₹{c.price}
                </div>
              ))}

              <hr />

              <h2>Total: ₹{total}</h2>

              <button
                onClick={() => {
                  alert("Order Placed 🎉");
                  setCart([]);
                  setShowCheckout(false);
                }}
                style={{
                  padding: "12px 20px",
                  background: "green",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Place Order
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default App;                                                                                                                                                 