import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import RatingStars from "../components/RatingStars";
import { useShop } from "../context/ShopContext";
import { formatDate, formatInr, prettyCategory } from "../utils/format";

// Product details page with images, price, reviews and related products.
export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, productsLoading, addToCart, toggleWishlist, isWishlisted } =
    useShop();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const product = products.find((item) => String(item.id) === String(id));

  // Related products are other products from the same category.
  const relatedProducts = product
    ? products
        .filter(
          (item) => item.category === product.category && item.id !== product.id
        )
        .slice(0, 4)
    : [];

  if (productsLoading) {
    return (
      <main className="container section">
        <p className="muted">Loading product details…</p>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="container section">
        <div className="empty-state">
          <h1>Product not found</h1>
          <p>This product may have been removed or the link is incorrect.</p>
          <Link to="/products" className="btn btn-primary">
            Browse All Electronics
          </Link>
        </div>
      </main>
    );
  }

  const activeImage = product.images[selectedImage] || product.thumbnail;

  function handleBuyNow() {
    addToCart(product, quantity, { silent: true });
    navigate("/checkout");
  }

  return (
    <main className="container section">
      <p className="breadcrumb">
        <Link to="/">Home</Link> / <Link to="/products">Products</Link> /{" "}
        <Link to={`/products?category=${encodeURIComponent(product.category)}`}>
          {prettyCategory(product.category)}
        </Link>{" "}
        / <span>{product.title}</span>
      </p>

      <div className="details-layout">
        {/* Gallery */}
        <div>
          <div className="gallery-main">
            <img src={activeImage} alt={product.title} />
            {product.discountPercentage > 0 && (
              <span className="badge badge-discount">
                {product.discountPercentage}% OFF
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="gallery-thumbs">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  className={index === selectedImage ? "thumb thumb-active" : "thumb"}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`View image ${index + 1}`}
                >
                  <img src={image} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="details-info">
          <p className="product-card-meta">
            {product.brand} · {prettyCategory(product.category)}
          </p>
          <h1>{product.title}</h1>
          <RatingStars rating={product.rating} />
          <span className="muted"> ({product.reviews.length} reviews)</span>

          <div className="price-row price-row-large">
            <span className="price-current">{formatInr(product.priceInr)}</span>
            {product.mrpInr > product.priceInr && (
              <>
                <span className="price-mrp">{formatInr(product.mrpInr)}</span>
                <span className="price-off">
                  Save {formatInr(product.mrpInr - product.priceInr)} (
                  {product.discountPercentage}% off)
                </span>
              </>
            )}
          </div>
          <p className="muted">Inclusive of all taxes. Free shipping above ₹999.</p>

          <p className="details-description">{product.description}</p>

          <p className={product.stock > 0 ? "stock-ok" : "stock-out"}>
            {product.stock > 0
              ? product.stock <= 10
                ? `Hurry — only ${product.stock} left in stock`
                : "In stock, ready to ship"
              : "Currently out of stock"}
          </p>

          <div className="quantity-row">
            <span>Quantity</span>
            <div className="quantity-picker">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(Math.min(10, quantity + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <div className="details-actions">
            <button
              type="button"
              className="btn btn-primary btn-large"
              onClick={() => addToCart(product, quantity)}
              disabled={product.stock === 0}
            >
              Add to Cart
            </button>
            <button
              type="button"
              className="btn btn-accent btn-large"
              onClick={handleBuyNow}
              disabled={product.stock === 0}
            >
              Buy Now
            </button>
            <button
              type="button"
              className="btn btn-outline btn-large"
              onClick={() => toggleWishlist(product)}
            >
              {isWishlisted(product.id) ? "♥ Wishlisted" : "♡ Wishlist"}
            </button>
          </div>

          <ul className="details-perks">
            <li>Free shipping on orders above ₹999</li>
            <li>7-day easy returns</li>
            <li>Cash on Delivery available</li>
          </ul>
        </div>
      </div>

      {/* Reviews */}
      <section className="section">
        <h2>Customer Reviews</h2>
        {product.reviews.length === 0 ? (
          <p className="muted">No reviews yet for this product. Be the first to review it.</p>
        ) : (
          <div className="review-list">
            {product.reviews.map((review, index) => (
              <article key={`${review.reviewerName}-${index}`} className="review-card">
                <div className="review-header">
                  <strong>{review.reviewerName || "Verified Buyer"}</strong>
                  <RatingStars rating={review.rating} showValue={false} />
                </div>
                <p>{review.comment}</p>
                {review.date && <p className="muted">{formatDate(review.date)}</p>}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="section">
          <div className="section-heading">
            <h2>Related Products</h2>
            <Link to={`/products?category=${encodeURIComponent(product.category)}`}>
              More in {prettyCategory(product.category)} →
            </Link>
          </div>
          <div className="product-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
