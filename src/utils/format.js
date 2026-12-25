// Helper functions for price and date formatting.
// DummyJSON gives price in dollars, so I converted it to rupees
// using 1 dollar = 100 rupees for this project.

export const USD_TO_INR = 100;

// Convert dollar price to rupees.
export function toInr(usdPrice) {
  return Math.round(Number(usdPrice || 0) * USD_TO_INR);
}

// Show price in Indian format, like ₹1,23,456.
export function formatInr(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));
}

// Calculate MRP from selling price and discount percentage.
export function mrpFromDiscount(sellingPriceInr, discountPercentage) {
  const discount = Number(discountPercentage || 0);
  if (discount <= 0 || discount >= 100) return sellingPriceInr;
  return Math.round(sellingPriceInr / (1 - discount / 100));
}

// Change "mobile-accessories" into "Mobile Accessories" for showing on screen.
export function prettyCategory(category) {
  if (!category) return "Electronics";
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Show date like "23 Dec 2026" on the orders page.
export function formatDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
