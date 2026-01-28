import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    // temporary login (later connect backend)
    navigate("/dashboard");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src="/logo.png" alt="logo" style={styles.logo} />

        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Login to continue</p>

        <input type="email" placeholder="Email" style={styles.input} />

        <div style={styles.passwordBox}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            style={{ ...styles.input, marginBottom: 0 }}
          />
          <span
            style={styles.showBtn}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>

        <p style={styles.signupText}>
          Don’t have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/signup")}>
            Sign up
          </span>
        </p>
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
    background: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "500px",
    padding: "70px 50px",
    borderRadius: "32px",
    background: "white",
    boxShadow: "0 40px 80px rgba(0,0,0,0.2)",
    textAlign: "center",
  },

  logo: {
    width: "100px",
    marginBottom: "40px",
  },

  title: {
    margin: 0,
    fontSize: "36px",
    fontWeight: "800",
    color: "#2d2d2d",
    letterSpacing: "-0.5px",
  },

  subtitle: {
    marginBottom: "40px",
    color: "#808080",
    fontSize: "16px",
    fontWeight: "500",
  },

  input: {
    width: "100%",
    padding: "16px 18px",
    marginBottom: "16px",
    borderRadius: "14px",
    border: "2px solid #f0f0f0",
    outline: "none",
    fontSize: "15px",
    fontWeight: "500",
    transition: "all 0.3s ease",
    backgroundColor: "#fafafa",
    boxSizing: "border-box",
  },

  inputFocus: {
    borderColor: "#085078",
    boxShadow: "0 0 0 4px rgba(8, 80, 120, 0.15)",
    backgroundColor: "#fff",
  },

  passwordBox: {
    position: "relative",
    marginBottom: "16px",
  },

  showBtn: {
    position: "absolute",
    right: "16px",
    top: "16px",
    fontSize: "13px",
    cursor: "pointer",
    color: "#085078",
    fontWeight: "700",
    transition: "all 0.2s",
  },

  button: {
    width: "100%",
    padding: "16px",
    borderRadius: "14px",
    border: "none",
    background: "linear-gradient(135deg, #085078 0%, #9AE4CB 100%)",
    color: "white",
    fontWeight: "800",
    cursor: "pointer",
    fontSize: "16px",
    transition: "all 0.3s ease",
    marginTop: "12px",
    boxShadow: "0 8px 24px rgba(8, 80, 120, 0.3)",
  },

  signupText: {
    marginTop: "28px",
    fontSize: "15px",
    color: "#808080",
  },

  link: {
    color: "#085078",
    cursor: "pointer",
    fontWeight: "800",
    transition: "all 0.2s",
  },
};
