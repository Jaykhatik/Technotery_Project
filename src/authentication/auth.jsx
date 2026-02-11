import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./cssOfAuth/Auth.css";

function Auth() {
  const [username, setUsername] = useState(""); // use username instead of email
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password
        }),
      });

      const data = await res.json();

      if (res.ok) {
        // Save user info + token in localStorage
        localStorage.setItem("admin", JSON.stringify(data));

        // Redirect to dashboard
        navigate("/", { replace: true });
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      setError("Server error");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Admin Login</h2>
        <p className="auth-subtitle">Welcome back, please login</p>

        {error && <p className="error-text">{error}</p>}

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="auth-btn">Login</button>
        </form>

        <div className="demo-credentials">
          <p><strong>Demo Admin</strong></p>
          <p>Username: <span>emilys</span></p>
          <p>Password: <span>emilyspass</span></p>
        </div>
      </div>
    </div>
  );
}

export default Auth;
