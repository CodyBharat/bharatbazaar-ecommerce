// All price calculations are kept in this file so cart page and
// checkout page show the same total.

// Promo codes for this project.
export const PROMO_CODES = {
  WELCOME10: { type: "percent", value: 10, label: "10% off your order" },
  BAZAAR500: {
    type: "flat",
    value: 500,
    minSubtotal: 4999,
    label: "₹500 off on orders above ₹4,999",
  },
};

export const FREE_SHIPPING_ABOVE = 999;
export const SHIPPING_FEE = 79;
export const TAX_RATE = 0.05; // 5% tax

// Check if the promo code entered by user is correct or not.
export function validatePromo(rawCode, subtotal) {
  const code = String(rawCode || "").trim().toUpperCase();
  if (!code) return { error: "Please enter a promo code." };

  const rule = PROMO_CODES[code];
  if (!rule) return { error: `"${code}" is not a valid promo code.` };

  if (rule.minSubtotal && subtotal < rule.minSubtotal) {
    return {
      error: `${code} needs a subtotal of at least ₹${rule.minSubtotal.toLocaleString("en-IN")}.`,
    };
  }
  return { code, ...rule };
}

// Calculate subtotal, discount, tax, shipping and final total.
export function calculateTotals(cartItems, appliedPromo) {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.priceInr * item.quantity,
    0
  );

  let promoDiscount = 0;
  if (appliedPromo) {
    promoDiscount =
      appliedPromo.type === "percent"
        ? Math.round((subtotal * appliedPromo.value) / 100)
        : Math.min(appliedPromo.value, subtotal);
  }

  const taxableAmount = Math.max(subtotal - promoDiscount, 0);
  const tax = Math.round(taxableAmount * TAX_RATE);

  // Shipping is free for big orders and for empty cart.
  const shipping =
    subtotal === 0 || taxableAmount >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;

  const total = taxableAmount + tax + shipping;
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return { subtotal, promoDiscount, tax, shipping, total, itemCount };
}
