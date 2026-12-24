import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { formatDate, formatInr } from "../utils/format";

// Order history page. Orders are shown only after login.
// New orders come first, then sample old orders.
export default function Orders() {
  const { orders, currentUser } = useShop();

  // If user is not logged in, ask them to login first.
  if (!currentUser) {
    return (
      <main className="container section">
        <h1>Order History</h1>
        <div className="empty-state">
          <h2>Please login to see your orders</h2>
          <p>Your order history is shown only after login.</p>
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

  return (
    <main className="container section">
      <h1>Order History</h1>
      <p className="muted">
        Showing orders for {currentUser.name} ({currentUser.email})
      </p>

      <div className="order-list">
        {orders.map((order) => (
          <article key={order.id} className="order-card">
            <header className="order-header">
              <div>
                <strong>Order {order.id}</strong>
                <span className="muted"> · Placed on {formatDate(order.placedAt)}</span>
              </div>
              <span
                className={`status-badge status-${order.status.toLowerCase()}`}
              >
                {order.status}
              </span>
            </header>

            <ul className="order-items">
              {order.items.map((item, index) => (
                <li key={`${order.id}-${item.id}-${index}`}>
                  <Link to={`/products/${item.id}`}>{item.title}</Link>
                  <span className="muted"> × {item.quantity}</span>
                  <span className="order-item-price">
                    {formatInr(item.priceInr * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <footer className="order-footer">
              <span className="muted">Paid via {order.paymentMethod}</span>
              {order.address && <span className="muted">Deliver to: {order.address}</span>}
              <strong>Total: {formatInr(order.total)}</strong>
            </footer>
          </article>
        ))}
      </div>

      <Link to="/products" className="btn btn-outline">
        Continue Shopping
      </Link>
    </main>
  );
}
