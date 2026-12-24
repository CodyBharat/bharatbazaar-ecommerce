import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";

// Header with logo, search bar, navigation links, wishlist and cart count.
export default function Header() {
  const { totals, wishlistItems, currentUser, logout } = useShop();
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  // Searching opens the products page with the search word in the URL.
  function handleSearchSubmit(event) {
    event.preventDefault();
    const query = searchText.trim();
    navigate(query ? `/products?search=${encodeURIComponent(query)}` : "/products");
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="BharatBazaar home">
          <img src="/logo.svg" alt="" className="logo-mark" />
          <span>
            Bharat<span className="logo-accent">Bazaar</span>
          </span>
        </Link>

        <div className="header-search">
          <form onSubmit={handleSearchSubmit} role="search">
            <input
              type="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search phones, laptops, earbuds…"
              aria-label="Search products"
            />
            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </form>
        </div>

        <nav className="header-nav" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/orders">Orders</NavLink>
          <NavLink to="/wishlist" className="nav-with-badge">
            Wishlist
            {wishlistItems.length > 0 && (
              <span className="count-badge">{wishlistItems.length}</span>
            )}
          </NavLink>
          <NavLink to="/cart" className="nav-with-badge">
            Cart
            {totals.itemCount > 0 && (
              <span className="count-badge">{totals.itemCount}</span>
            )}
          </NavLink>

          {currentUser ? (
            <span className="header-user">
              <span className="header-user-name">
                Hi, {currentUser.name.split(" ")[0]}
              </span>
              <button type="button" className="btn btn-ghost btn-small" onClick={logout}>
                Logout
              </button>
            </span>
          ) : (
            <Link to="/login" className="btn btn-outline btn-small">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
