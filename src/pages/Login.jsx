import { useState } from "react";
import { loginUser } from "../utils/auth.jsx";

export default function Login({ onLogin, onSwitch }) {
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!identity || !password) {
      alert("Please fill all fields");
      return;
    }

    const res = loginUser(identity, password);

    if (!res.success) {
      alert("Please enter correct email/mobile and password");
    } else {
      onLogin();
    }
  };

  return (
    <div className="auth-wrapper">
    <div className="auth-card">
      <h2>Login</h2>

      <input
        placeholder="Email or Mobile Number"
        onChange={(e) => setIdentity(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      <p>
        New user?{" "}
        <span className="link" onClick={() => onSwitch("register")}>
          Register
        </span>
      </p>
    </div>
    </div>
  );
}
