import { useState } from "react";
import { loginUser } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import { getCart } from "../utils/cart";

export default function Login({ setCartCount }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = loginUser(form.email, form.password);
    if (user) {
      setCartCount(getCart(user.email).length);
      if (user.role === "Admin") navigate("/admin");
      else if (user.role === "Dealer") navigate("/dealer");
      else navigate("/user");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div  className="container mt-5">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="p-3 border rounded">
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            required
            type="email"
            className="form-control"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            required
            type="password"
            className="form-control"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>
        <button className="btn btn-success" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}
