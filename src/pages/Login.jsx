import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";

// Login page. User details are checked from localStorage.
export default function Login() {
  const { login, showToast } = useShop();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!password) nextErrors.password = "Please enter your password.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const result = login({ email, password });
    if (result.error) {
      setErrors({ form: result.error });
      return;
    }
    showToast(`Welcome back, ${result.user.name.split(" ")[0]}!`);
    navigate("/");
  }

  return (
    <main className="container section auth-layout">
      <form className="form-card auth-card" onSubmit={handleSubmit} noValidate>
        <h1>Welcome back</h1>
        <p className="muted">Log in to your BharatBazaar account.</p>

        {errors.form && <p className="form-error form-error-banner">{errors.form}</p>}

        <label>
          Email *
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </label>

        <label>
          Password *
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your password"
            autoComplete="current-password"
          />
          {errors.password && <span className="form-error">{errors.password}</span>}
        </label>

        <button type="submit" className="btn btn-primary btn-large btn-block">
          Login
        </button>
        <p className="muted auth-switch">
          New to BharatBazaar? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </main>
  );
}
