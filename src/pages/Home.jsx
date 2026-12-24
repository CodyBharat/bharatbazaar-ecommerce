import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";
import { prettyCategory } from "../utils/format";

// Home page with banner, electronics types and featured products.
export default function Home() {
  const { products, productsLoading } = useShop();

  // Count products in each category for the category cards.
  const categoryCounts = {};
  products.forEach((product) => {
    categoryCounts[product.category] =
      (categoryCounts[product.category] || 0) + 1;
  });
  const categories = Object.entries(categoryCounts)
    .map(([slug, count]) => ({ slug, count }))
    .sort((a, b) => b.count - a.count);

  // Featured products are simply the highest rated products.
  const featuredProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  return (
    <main>
      {/* Banner */}
      <section className="hero">
        <div className="container hero-inner">
          <p className="hero-eyebrow">Welcome to BharatBazaar</p>
          <h1>Your own electronics bazaar.</h1>
          <p className="hero-text">
            Smartphones, laptops, tablets and accessories at good prices,
            with fast delivery and easy returns.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary btn-large">
              Shop All Electronics
            </Link>
            <Link to="/products?sort=rating" className="btn btn-outline-light btn-large">
              Top Rated
            </Link>
          </div>
          <p className="hero-note">
            New here? Use code <strong>WELCOME10</strong> for 10% off your first order.
            Free shipping on orders above ₹999.
          </p>
        </div>
      </section>

      {/* Electronics types */}
      <section className="container section">
        <div className="section-heading">
          <h2>Shop by Electronics Type</h2>
          <Link to="/products">View all electronics →</Link>
        </div>

        {productsLoading ? (
          <p className="muted">Loading products…</p>
        ) : (
          <div className="category-grid">
            {categories.map((category) => (
              <Link
                key={category.slug}
                to={`/products?category=${encodeURIComponent(category.slug)}`}
                className="category-card"
              >
                <span className="category-name">{prettyCategory(category.slug)}</span>
                <span className="category-count">{category.count} products</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Featured products */}
      <section className="container section">
        <div className="section-heading">
          <h2>Featured Products</h2>
          <Link to="/products?sort=rating">See top rated →</Link>
        </div>

        {productsLoading ? (
          <p className="muted">Loading products…</p>
        ) : (
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
