import { useState } from "react";
import { Link } from "react-router-dom";
import OrderSummary from "../components/OrderSummary";
import { useShop } from "../context/ShopContext";
import { formatInr } from "../utils/format";

// Checkout page with address form, payment options and order summary.
// Payment is only for demo, no real money is taken.
export default function Checkout() {
  const { cartItems, totals, appliedPromo, currentUser, placeOrder } = useShop();

  const [form, setForm] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "upi",
    upiId: "",
    cardNumber: "",
    cardName: "",
    cardExpiry: "",
    cardCvv: "",
  });
  const [errors, setErrors] = useState({});
  const [placedOrder, setPlacedOrder] = useState(null);

  function updateField(field, value) {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  // Check all form fields and collect error messages.
  function validate() {
    const nextErrors = {};

    if (form.name.trim().length < 3) nextErrors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (form.address.trim().length < 10) {
      nextErrors.address = "Please enter your full delivery address.";
    }
    if (!form.city.trim()) nextErrors.city = "City is required.";
    if (!form.state.trim()) nextErrors.state = "State is required.";
    if (!/^\d{6}$/.test(form.pincode.trim())) {
      nextErrors.pincode = "Enter a valid 6-digit PIN code.";
    }

    if (form.paymentMethod === "upi") {
      if (!/^[\w.-]+@[\w.-]+$/.test(form.upiId.trim())) {
        nextErrors.upiId = "Enter a valid UPI ID, e.g. yourname@okbank.";
      }
    }
    if (form.paymentMethod === "card") {
      const digits = form.cardNumber.replace(/\s/g, "");
      if (!/^\d{16}$/.test(digits)) {
        nextErrors.cardNumber = "Enter the 16-digit card number.";
      }
      if (!form.cardName.trim()) nextErrors.cardName = "Name on card is required.";
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.cardExpiry.trim())) {
        nextErrors.cardExpiry = "Use MM/YY format.";
      }
      if (!/^\d{3}$/.test(form.cardCvv.trim())) {
        nextErrors.cardCvv = "Enter the 3-digit CVV.";
      }
    }
    return nextErrors;
  }

  function handlePlaceOrder(event) {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const paymentLabels = { upi: "UPI", card: "Card", cod: "Cash on Delivery" };
    const order = placeOrder({
      paymentMethod: paymentLabels[form.paymentMethod],
      address: `${form.address.trim()}, ${form.city.trim()}, ${form.state.trim()} - ${form.pincode.trim()}`,
    });
    setPlacedOrder(order);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Show this screen after the order is placed.
  if (placedOrder) {
    return (
      <main className="container section">
        <div className="empty-state success-state">
          <div className="empty-icon" aria-hidden="true">✅</div>
          <h1>Order placed successfully!</h1>
          <p>
            Thank you for shopping with BharatBazaar. Your order{" "}
            <strong>{placedOrder.id}</strong> of{" "}
            <strong>{formatInr(placedOrder.total)}</strong> is being processed
            and will be delivered to:
          </p>
          <p className="success-address">{placedOrder.address}</p>
          <p className="muted">Payment method: {placedOrder.paymentMethod}</p>
          <div className="hero-actions">
            <Link to="/orders" className="btn btn-primary btn-large">
              View Order History
            </Link>
            <Link to="/products" className="btn btn-outline btn-large">
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Order can be placed only after login, like a real shop.
  // Cart items stay saved, user can login and come back.
  if (!currentUser) {
    return (
      <main className="container section">
        <h1>Checkout</h1>
        <div className="empty-state">
          <h2>Please login to place your order</h2>
          <p>Your cart is saved. Login or register, then come back to checkout.</p>
          <Link to="/login" className="btn btn-primary">
            Login
          </Link>{" "}
          <Link to="/register" className="btn btn-outline">
            Register
          </Link>
        </div>
      </main>
    );
  }

  // If cart is empty, checkout cannot be done.
  if (cartItems.length === 0) {
    return (
      <main className="container section">
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">🛒</div>
          <h1>Your cart is empty</h1>
          <p>Add some products to your cart before checking out.</p>
          <Link to="/products" className="btn btn-primary btn-large">
            Browse Products
          </Link>
        </div>
      </main>
    );
  }

  const fieldError = (field) =>
    errors[field] ? <span className="form-error">{errors[field]}</span> : null;

  return (
    <main className="container section">
      <h1>Checkout</h1>

      <div className="cart-layout">
        <form className="checkout-form" onSubmit={handlePlaceOrder} noValidate>
          <section className="form-card">
            <h2>Delivery Details</h2>
            <div className="form-grid">
              <label>
                Full name *
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="e.g. Bharat Sharma"
                />
                {fieldError("name")}
              </label>
              <label>
                Email *
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="you@example.com"
                />
                {fieldError("email")}
              </label>
              <label>
                Mobile number *
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                />
                {fieldError("phone")}
              </label>
              <label>
                PIN code *
                <input
                  type="text"
                  value={form.pincode}
                  onChange={(e) => updateField("pincode", e.target.value)}
                  placeholder="6-digit PIN code"
                  maxLength={6}
                />
                {fieldError("pincode")}
              </label>
              <label className="form-wide">
                Delivery address *
                <textarea
                  value={form.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  placeholder="House / flat number, street, landmark"
                  rows={3}
                />
                {fieldError("address")}
              </label>
              <label>
                City *
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="City"
                />
                {fieldError("city")}
              </label>
              <label>
                State *
                <input
                  type="text"
                  value={form.state}
                  onChange={(e) => updateField("state", e.target.value)}
                  placeholder="State"
                />
                {fieldError("state")}
              </label>
            </div>
          </section>

          <section className="form-card">
            <h2>Payment Method</h2>
            <p className="muted">Online payment gateway integration is in progress.</p>

            <div className="payment-options" role="radiogroup" aria-label="Payment method">
              {[
                { value: "upi", label: "UPI", hint: "GPay / PhonePe / Paytm" },
                { value: "card", label: "Credit / Debit Card", hint: "Visa, Mastercard, RuPay" },
                { value: "cod", label: "Cash on Delivery", hint: "Pay when your order arrives" },
              ].map((option) => (
                <label
                  key={option.value}
                  className={
                    form.paymentMethod === option.value
                      ? "payment-option payment-option-active"
                      : "payment-option"
                  }
                >
                  <input
                    type="radio"
                    name="payment-method"
                    value={option.value}
                    checked={form.paymentMethod === option.value}
                    onChange={() => updateField("paymentMethod", option.value)}
                  />
                  <span>
                    <strong>{option.label}</strong>
                    <small>{option.hint}</small>
                  </span>
                </label>
              ))}
            </div>

            {form.paymentMethod === "upi" && (
              <label>
                UPI ID *
                <input
                  type="text"
                  value={form.upiId}
                  onChange={(e) => updateField("upiId", e.target.value)}
                  placeholder="yourname@okbank"
                />
                {fieldError("upiId")}
              </label>
            )}

            {form.paymentMethod === "card" && (
              <div className="form-grid">
                <label className="form-wide">
                  Card number *
                  <input
                    type="text"
                    value={form.cardNumber}
                    onChange={(e) => updateField("cardNumber", e.target.value)}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                  {fieldError("cardNumber")}
                </label>
                <label>
                  Name on card *
                  <input
                    type="text"
                    value={form.cardName}
                    onChange={(e) => updateField("cardName", e.target.value)}
                    placeholder="Name printed on card"
                  />
                  {fieldError("cardName")}
                </label>
                <label>
                  Expiry (MM/YY) *
                  <input
                    type="text"
                    value={form.cardExpiry}
                    onChange={(e) => updateField("cardExpiry", e.target.value)}
                    placeholder="MM/YY"
                    maxLength={5}
                  />
                  {fieldError("cardExpiry")}
                </label>
                <label>
                  CVV *
                  <input
                    type="password"
                    value={form.cardCvv}
                    onChange={(e) => updateField("cardCvv", e.target.value)}
                    placeholder="3-digit CVV"
                    maxLength={3}
                  />
                  {fieldError("cardCvv")}
                </label>
              </div>
            )}

            {form.paymentMethod === "cod" && (
              <p className="muted">
                Please keep {formatInr(totals.total)} ready. Our delivery partner
                accepts cash and UPI at your doorstep.
              </p>
            )}
          </section>

          <button type="submit" className="btn btn-accent btn-large btn-block">
            Place Order · {formatInr(totals.total)}
          </button>
        </form>

        <aside>
          <OrderSummary totals={totals} appliedPromo={appliedPromo} />
          <div className="summary-card">
            <h3>Items in this order</h3>
            <ul className="checkout-items">
              {cartItems.map((item) => (
                <li key={item.id}>
                  <img src={item.thumbnail} alt="" />
                  <span>
                    {item.title}
                    <small>Qty {item.quantity}</small>
                  </span>
                  <strong>{formatInr(item.priceInr * item.quantity)}</strong>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
