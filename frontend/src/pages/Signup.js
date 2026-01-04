import api from "../api";
import { Link } from "react-router-dom";

export default function Signup() {
  const handleSignup = async (e) => {
    e.preventDefault();

    await api.post("/auth/signup", {
      name: e.target.name.value,
      email: e.target.email.value,
      password: e.target.password.value
    });

    alert("Signup Successful");
    window.location.href = "/";
  };

  return (
    <form onSubmit={handleSignup}>
      <h2>Signup</h2>

      <input name="name" placeholder="Name" required />
      <input type="email" name="email" placeholder="Email" required />
      <input type="password" name="password" placeholder="Password" required />

      <button>Signup</button>

      <p>
        Already registered? <Link to="/">Login</Link>
      </p>
    </form>
  );
}
