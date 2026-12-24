import { Link } from "react-router-dom";
import RatingStars from "../components/RatingStars";
import { useShop } from "../context/ShopContext";
import { formatInr, prettyCategory } from "../utils/format";

// Wishlist page. Saved products stay in localStorage.
export default function Wishlist() {
  const { wishlistItems, toggleWishlist, moveWishlistItemToCart } = useShop();

  if (wishlistItems.length === 0) {
    return (
      <main className="container section">
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">♡</div>
          <h1>Your wishlist is empty</h1>
          <p>Click the heart icon on a product to save it here.</p>
          <Link to="/products" className="btn btn-primary btn-large">
            Discover Electronics
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container section">
      <h1>My Wishlist</h1>
      <p className="muted">
        {wishlistItems.length} saved item{wishlistItems.length === 1 ? "" : "s"}
      </p>

      <div className="cart-items">
        {wishlistItems.map((product) => (
          <article key={product.id} className="cart-item">
            <Link to={`/products/${product.id}`}>
              <img src={product.thumbnail} alt={product.title} className="cart-item-image" />
            </Link>
            <div className="cart-item-info">
              <p className="product-card-meta">
                {product.brand} · {prettyCategory(product.category)}
              </p>
              <Link to={`/products/${product.id}`} className="cart-item-title">
                {product.title}
              </Link>
              <RatingStars rating={product.rating} />
              <div className="price-row">
                <span className="price-current">{formatInr(product.priceInr)}</span>
                {product.mrpInr > product.priceInr && (
                  <span className="price-mrp">{formatInr(product.mrpInr)}</span>
                )}
              </div>
              <div className="cart-item-controls">
                <button
                  type="button"
                  className="btn btn-primary btn-small"
                  onClick={() => moveWishlistItemToCart(product)}
                >
                  Move to Cart
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-small"
                  onClick={() => toggleWishlist(product)}
                >
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
