import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { formatInr, prettyCategory } from "../utils/format";
import RatingStars from "./RatingStars";

// One product card. I reused this card on the home page, products page
// and related products section.
export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const wishlisted = isWishlisted(product.id);
  const lowStock = product.stock > 0 && product.stock <= 10;

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-image-wrap">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-card-image"
          loading="lazy"
        />
        {product.discountPercentage > 0 && (
          <span className="badge badge-discount">
            {product.discountPercentage}% OFF
          </span>
        )}
      </Link>

      <button
        type="button"
        className={wishlisted ? "wishlist-btn wishlist-btn-active" : "wishlist-btn"}
        onClick={() => toggleWishlist(product)}
        aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        {wishlisted ? "♥" : "♡"}
      </button>

      <div className="product-card-body">
        <p className="product-card-meta">
          {product.brand} · {prettyCategory(product.category)}
        </p>
        <Link to={`/products/${product.id}`} className="product-card-title">
          {product.title}
        </Link>
        <RatingStars rating={product.rating} />

        <div className="price-row">
          <span className="price-current">{formatInr(product.priceInr)}</span>
          {product.mrpInr > product.priceInr && (
            <span className="price-mrp">{formatInr(product.mrpInr)}</span>
          )}
        </div>

        {lowStock && <p className="stock-note">Only {product.stock} left in stock</p>}

        <button
          type="button"
          className="btn btn-primary btn-block"
          onClick={() => addToCart(product)}
          disabled={product.stock === 0}
        >
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
