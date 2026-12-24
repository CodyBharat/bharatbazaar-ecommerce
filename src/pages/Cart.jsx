import { useState } from "react";
import { Link } from "react-router-dom";
import OrderSummary from "../components/OrderSummary";
import { useShop } from "../context/ShopContext";
import { formatInr } from "../utils/format";

// Cart page. Cart items are saved in localStorage, so they stay
// after refreshing the page.
export default function Cart() {
  const {
    cartItems,
    updateCartQuantity,
    removeFromCart,
    totals,
    appliedPromo,
    applyPromo,
    removePromo,
  } = useShop();

  const [promoText, setPromoText] = useState("");
  const [promoError, setPromoError] = useState("");

  function handleApplyPromo(event) {
    event.preventDefault();
    const result = applyPromo(promoText);
    if (result.error) {
      setPromoError(result.error);
    } else {
      setPromoError("");
      setPromoText("");
    }
  }

  if (cartItems.length === 0) {
    return (
      <main className="container section">
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">🛒</div>
          <h1>Your cart is empty</h1>
          <p>You have not added any product yet.</p>
          <Link to="/products" className="btn btn-primary btn-large">
            Start Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container section">
      <h1>Shopping Cart</h1>

      <div className="cart-layout">
        <section className="cart-items" aria-label="Cart items">
          {cartItems.map((item) => (
            <article key={item.id} className="cart-item">
              <Link to={`/products/${item.id}`}>
                <img src={item.thumbnail} alt={item.title} className="cart-item-image" />
              </Link>

              <div className="cart-item-info">
                <p className="product-card-meta">{item.brand}</p>
                <Link to={`/products/${item.id}`} className="cart-item-title">
                  {item.title}
                </Link>
                <div className="price-row">
                  <span className="price-current">{formatInr(item.priceInr)}</span>
                  {item.mrpInr > item.priceInr && (
                    <span className="price-mrp">{formatInr(item.mrpInr)}</span>
                  )}
                </div>

                <div className="cart-item-controls">
                  <div className="quantity-picker">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      aria-label={`Decrease quantity of ${item.title}`}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      aria-label={`Increase quantity of ${item.title}`}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-small"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="cart-item-total">
                {formatInr(item.priceInr * item.quantity)}
              </div>
            </article>
          ))}

          <Link to="/products" className="continue-shopping">
            ← Continue shopping
          </Link>
        </section>

        <aside>
          <OrderSummary totals={totals} appliedPromo={appliedPromo} />

          {/* Promo code box */}
          <div className="summary-card promo-card">
            <h3>Have a promo code?</h3>
            {appliedPromo ? (
              <p className="promo-applied">
                <strong>{appliedPromo.code}</strong> applied — {appliedPromo.label}{" "}
                <button type="button" className="btn btn-ghost btn-small" onClick={removePromo}>
                  Remove
                </button>
              </p>
            ) : (
              <form onSubmit={handleApplyPromo} className="promo-form">
                <input
                  type="text"
                  value={promoText}
                  onChange={(event) => setPromoText(event.target.value)}
                  placeholder="Enter code, e.g. WELCOME10"
                  aria-label="Promo code"
                />
                <button type="submit" className="btn btn-outline">
                  Apply
                </button>
              </form>
            )}
            {promoError && <p className="form-error">{promoError}</p>}
            <p className="muted promo-hint">
              Try <strong>WELCOME10</strong> for 10% off, or <strong>BAZAAR500</strong> for
              ₹500 off above ₹4,999.
            </p>
          </div>

          <Link to="/checkout" className="btn btn-accent btn-large btn-block">
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </main>
  );
}
