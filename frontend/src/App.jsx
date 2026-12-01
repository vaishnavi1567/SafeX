
import { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login interface is working!");
  };

  return (
    <div className="login-page">
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">X</span>
          <span>SafeX</span>
        </div>
        <span className="secure-label">Secure Banking</span>
      </nav>

      <main className="login-container">
        <div className="welcome-section">
          <div className="shield">🛡️</div>
          <h1>Welcome Back</h1>
          <p>
            Your money deserves better protection.
            <br />
            Sign in to access your secure account.
          </p>
        </div>

        <form className="login-card" onSubmit={handleLogin}>
          <h2>Sign In</h2>
          <p className="card-description">
            Enter your account details to continue.
          </p>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Sign In</button>

          <div className="security-note">
            <span>🔒</span>
            Your account security is our priority.
          </div>
        </form>
      </main>

      <footer>
        © 2026 SafeX. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
