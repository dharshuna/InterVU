import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src="/logo.png" alt="logo" style={styles.logo} />

        <h1 style={styles.title}>InterVU</h1>
        <p style={styles.tagline}>Practice • Improve • Get Hired</p>

        <div style={styles.spinner}></div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #085078, #085078)",
    fontFamily: "Segoe UI, sans-serif",
  },

  card: {
    textAlign: "center",
    padding: "50px 60px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
    color: "white",
    animation: "fadeIn 1.2s ease-in-out",
  },

  logo: {
    width: "140px",
    marginBottom: "20px",
  },

  title: {
    fontSize: "42px",
    fontWeight: "bold",
    letterSpacing: "1px",
  },

  tagline: {
    marginTop: "8px",
    opacity: 0.9,
  },

  spinner: {
    margin: "25px auto 0",
    width: "30px",
    height: "30px",
    border: "4px solid rgba(255,255,255,0.3)",
    borderTop: "4px solid white",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
};
