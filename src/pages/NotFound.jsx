import { Link } from "react-router-dom";

// This page shows when the URL is wrong.
export default function NotFound() {
  return (
    <main className="container section">
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">404</div>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist or has moved.</p>
        <Link to="/" className="btn btn-primary btn-large">
          Go to Home
        </Link>
      </div>
    </main>
  );
}
