import { useState } from "react";
import { registerUser } from "../utils/auth.jsx";

export default function Register({ onSwitch }) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = () => {
    if (!name || !mobile || !email || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      alert("Please enter valid mobile number");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      alert("Please enter valid email");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const res = registerUser(name, mobile, email, password);

    if (!res.success) {
      alert(res.message);
    } else {
      alert("Registration successful. Please login.");
      onSwitch("login");
    }
  };

  return (
    <div className="auth-wrapper">
    <div className="auth-card">
      <h2>Register</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Mobile Number" onChange={(e) => setMobile(e.target.value)} />
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <input type="password" placeholder="Confirm Password" onChange={(e) => setConfirmPassword(e.target.value)} />

      <button onClick={handleRegister}>Register</button>

      <p>
        Already registered?{" "}
        <span className="link" onClick={() => onSwitch("login")}>Login</span>
      </p>
    </div>
    </div>
  );
}
