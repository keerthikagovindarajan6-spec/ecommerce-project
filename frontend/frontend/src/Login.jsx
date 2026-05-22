import { useState } from "react";

function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    if (email && password) {
      setIsLoggedIn(true);
    } else {
      alert("Enter Email & Password");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1607082350899-7e105aa886ae?q=80&w=1600&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* DARK LIGHT OVERLAY */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.45)",
        }}
      ></div>

      {/* COLOR GLOW */}
      <div
        style={{
          position: "absolute",
          width: "350px",
          height: "350px",
          background: "#ff0080",
          borderRadius: "50%",
          top: "-100px",
          left: "-100px",
          filter: "blur(130px)",
          opacity: 0.5,
        }}
      ></div>

      <div
        style={{
          position: "absolute",
          width: "350px",
          height: "350px",
          background: "#00c6ff",
          borderRadius: "50%",
          bottom: "-100px",
          right: "-100px",
          filter: "blur(130px)",
          opacity: 0.5,
        }}
      ></div>

      {/* LOGIN BOX */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "380px",
          padding: "40px",
          borderRadius: "25px",
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(18px)",
          boxShadow: "0 10px 35px rgba(0,0,0,0.4)",
          border: "1px solid rgba(255,255,255,0.2)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "white",
            fontSize: "38px",
            marginBottom: "10px",
          }}
        >
          🛒 MyShop
        </h1>

        <p
          style={{
            color: "rgba(255,255,255,0.85)",
            marginBottom: "30px",
          }}
        >
          Welcome👋
        </p>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "18px",
            borderRadius: "12px",
            border: "none",
            outline: "none",
            fontSize: "15px",
            background: "rgba(255,255,255,0.9)",
          }}
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "25px",
            borderRadius: "12px",
            border: "none",
            outline: "none",
            fontSize: "15px",
            background: "rgba(255,255,255,0.9)",
          }}
        />

        {/* LOGIN BUTTON */}
        <button
          onClick={login}
          style={{
            width: "100%",
            padding: "14px",
            border: "none",
            borderRadius: "12px",
            background: "linear-gradient(135deg,#ff6a00,#ee0979)",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "17px",
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
