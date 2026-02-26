import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [role, setRole] = useState("user");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
    setLoading(true);

    setTimeout(() => {
      localStorage.setItem("role", role);
      if (role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    }, 1500);
  };

  return (
    <div style={styles.container}>
      
      {/* Floating Background Circles */}
      <div style={styles.circle1}></div>
      <div style={styles.circle2}></div>

      <div style={styles.card}>
        <h1 style={styles.logo}>ConfSphere</h1>
        <p style={styles.subtitle}>Academic Conference Portal</p>

        <input
          type="text"
          placeholder="Username"
          style={styles.input}
        />

        <div style={{ position: "relative" }}>
          <input
            type={passwordVisible ? "text" : "password"}
            placeholder="Password"
            style={styles.input}
          />
          <span
            onClick={() => setPasswordVisible(!passwordVisible)}
            style={styles.eye}
          >
            {passwordVisible ? "🙈" : "👁"}
          </span>
        </div>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={styles.select}
        >
          <option value="user">User Login</option>
          <option value="admin">Admin Login</option>
        </select>

        <button onClick={handleLogin} style={styles.button}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #CBAACB, #F7C6CE, #B3E5D6, #A3D5F7, #FFF3B0, #FFD2A6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    fontFamily: "Segoe UI"
  },
  circle1: {
    position: "absolute",
    width: "300px",
    height: "300px",
    background: "rgba(0,255,255,0.2)",
    borderRadius: "50%",
    top: "-50px",
    left: "-50px"
  },
  circle2: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "rgba(255,0,150,0.2)",
    borderRadius: "50%",
    bottom: "-100px",
    right: "-100px"
  },
  card: {
    width: "380px",
    padding: "40px",
    borderRadius: "20px",
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(15px)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
    display: "flex",
    flexDirection: "column",
    zIndex: 2
  },
  logo: {
    color: "#081313",
    textAlign: "center",
    marginBottom: "5px"
  },
  subtitle: {
    textAlign: "center",
    color: "black",
    marginBottom: "25px",
    fontSize: "14px",
    opacity: 0.8
  },
  input: {
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "none",
    outline: "none"
  },
  select: {
    padding: "12px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "none"
  },
  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "linear-gradient(to right, #00f2fe, #4facfe)",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s"
  },
  eye: {
    position: "absolute",
    right: "15px",
    top: "12px",
    cursor: "pointer"
  }
};