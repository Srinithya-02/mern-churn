import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UserSignup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: 25,
    gender: "Male",
    subscription_plan: "Basic",
    hours_per_week: 3,
    sessions_per_week: 1,
    tenure_months: 3,
    device_type: "Mobile",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: isNaN(value) ? value : Number(value),
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/user/signup", form);
      alert("User created successfully");
      navigate("/user/login");
    } catch (err) {
      alert(err.response?.data?.detail || "Signup failed");
    }
  };

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h2>User Signup</h2>
      <form onSubmit={handleSignup}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <br /><br />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default UserSignup;