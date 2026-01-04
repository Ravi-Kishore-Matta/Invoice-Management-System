import api from "../api";
import { Link } from "react-router-dom";

export default function Login() {
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/login", {
        email: e.target.email.value,
        password: e.target.password.value
      });

      // ✅ Save login state
      localStorage.setItem("isLoggedIn", "true");

      alert("Login Successful");
      window.location.href = "/home";
    } catch {
      alert("Invalid Credentials");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input type="email" name="email" placeholder="Email" required />
      <input type="password" name="password" placeholder="Password" required />

      <button>Login</button>

      <p>
        New user? <Link to="/signup">Signup</Link>
      </p>
    </form>
  );
}
