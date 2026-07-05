import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UserLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/user/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.access_token);
      navigate("/user/dashboard");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h2>User Login</h2>
      <form onSubmit={handleLogin}>
        <input placeholder="Email"
          onChange={(e) => setEmail(e.target.value)} required />
        <input type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)} required />
        <br /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default UserLogin;