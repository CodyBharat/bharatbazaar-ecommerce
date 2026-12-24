import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";

// Register page. New account is saved in localStorage and the user
// is logged in directly after registration.
export default function Register() {
  const { register, showToast } = useShop();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  function updateField(field, value) {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};

    if (form.name.trim().length < 3) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }
    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const result = register(form);
    if (result.error) {
      setErrors({ form: result.error });
      return;
    }
    showToast(`Account created. Welcome to BharatBazaar, ${result.user.name.split(" ")[0]}!`);
    navigate("/");
  }

  return (
    <main className="container section auth-layout">
      <form className="form-card auth-card" onSubmit={handleSubmit} noValidate>
        <h1>Create your account</h1>
        <p className="muted">Join BharatBazaar for faster checkout and order tracking.</p>

        {errors.form && <p className="form-error form-error-banner">{errors.form}</p>}

        <label>
          Full name *
          <input
            type="text"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="e.g. Bharat Sharma"
            autoComplete="name"
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </label>

        <label>
          Email *
          <input
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </label>

        <label>
          Password *
          <input
            type="password"
            value={form.password}
            onChange={(e) => updateField("password", e.target.value)}
            placeholder="At least 6 characters"
            autoComplete="new-password"
          />
          {errors.password && <span className="form-error">{errors.password}</span>}
        </label>

        <label>
          Confirm password *
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(e) => updateField("confirmPassword", e.target.value)}
            placeholder="Repeat your password"
            autoComplete="new-password"
          />
          {errors.confirmPassword && (
            <span className="form-error">{errors.confirmPassword}</span>
          )}
        </label>

        <button type="submit" className="btn btn-primary btn-large btn-block">
          Create Account
        </button>
        <p className="muted auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </main>
  );
}
