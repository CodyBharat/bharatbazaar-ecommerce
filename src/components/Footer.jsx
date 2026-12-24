import { Link } from "react-router-dom";

// Footer with shop links, account links and contact details.
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-logo">
            <img src="/logo.svg" alt="" className="logo-mark" />
            BharatBazaar
          </p>
          <p className="footer-tagline">Your own electronics bazaar.</p>
          <p className="footer-text">
            Smartphones, laptops, tablets and accessories, with delivery
            all over India.
          </p>
        </div>

        <nav aria-label="Shop links">
          <h3>Shop</h3>
          <Link to="/products">All Electronics</Link>
          <Link to="/wishlist">My Wishlist</Link>
          <Link to="/cart">My Cart</Link>
          <Link to="/orders">Order History</Link>
        </nav>

        <nav aria-label="Account links">
          <h3>Account</h3>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/checkout">Checkout</Link>
        </nav>

        <div>
          <h3>Customer Care</h3>
          <p className="footer-text">support@bharatbazaar.example</p>
          <p className="footer-text">Mon–Sat, 9 AM – 7 PM IST</p>
          <p className="footer-text">Easy 7-day returns · Secure payments</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} BharatBazaar. All rights reserved.</span>
          <span>Developed by Bharat Sharma</span>
        </div>
      </div>
    </footer>
  );
}
