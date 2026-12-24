import { formatInr } from "../utils/format";
import { FREE_SHIPPING_ABOVE } from "../utils/pricing";

// Price details box used on both the cart page and checkout page.
export default function OrderSummary({ totals, appliedPromo }) {
  const amountForFreeShipping = FREE_SHIPPING_ABOVE - (totals.subtotal - totals.promoDiscount);

  return (
    <div className="summary-card">
      <h2>Order Summary</h2>
      <dl className="summary-rows">
        <div>
          <dt>Subtotal ({totals.itemCount} item{totals.itemCount === 1 ? "" : "s"})</dt>
          <dd>{formatInr(totals.subtotal)}</dd>
        </div>
        {totals.promoDiscount > 0 && (
          <div className="summary-discount">
            <dt>Promo discount{appliedPromo ? ` (${appliedPromo.code})` : ""}</dt>
            <dd>− {formatInr(totals.promoDiscount)}</dd>
          </div>
        )}
        <div>
          <dt>Taxes (GST estimate 5%)</dt>
          <dd>{formatInr(totals.tax)}</dd>
        </div>
        <div>
          <dt>Shipping</dt>
          <dd>{totals.shipping === 0 ? "FREE" : formatInr(totals.shipping)}</dd>
        </div>
        <div className="summary-total">
          <dt>Total</dt>
          <dd>{formatInr(totals.total)}</dd>
        </div>
      </dl>

      {totals.shipping > 0 && amountForFreeShipping > 0 && (
        <p className="summary-note">
          Add {formatInr(amountForFreeShipping)} more to get FREE shipping.
        </p>
      )}
    </div>
  );
}
