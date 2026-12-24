import { createContext, useContext, useEffect, useState } from "react";
import { fallbackProducts } from "../data/fallbackProducts";
import { mrpFromDiscount, toInr } from "../utils/format";
import { calculateTotals, validatePromo } from "../utils/pricing";

// I used one context for the full shop so all pages can share the same
// data - products, cart, wishlist, user, orders and promo code.
// Cart, wishlist, user and orders are saved in localStorage.

const ShopContext = createContext(null);

// Keys used for saving data in localStorage.
const STORAGE_KEYS = {
  cart: "bharatbazaar_cart",
  wishlist: "bharatbazaar_wishlist",
  users: "bharatbazaar_users",
  currentUser: "bharatbazaar_current_user",
  orders: "bharatbazaar_orders",
  promo: "bharatbazaar_promo",
};

// Read saved data from localStorage. If data is not correct, return
// the default value so the app does not crash.
function readStored(key, defaultValue) {
  try {
    const savedData = localStorage.getItem(key);
    return savedData ? JSON.parse(savedData) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function writeStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // If localStorage is blocked, app will still work for this visit.
  }
}

// Change API product data into the format used in my pages.
// Price is converted to rupees here only.
function formatProduct(product) {
  const priceInr = toInr(product.price);
  const discountPercentage = Number(product.discountPercentage || 0);
  const images =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : [product.thumbnail].filter(Boolean);

  return {
    id: product.id,
    title: product.title,
    description: product.description || "",
    category: product.category || "mobile-accessories",
    brand: product.brand || "BharatBazaar",
    priceInr,
    mrpInr: mrpFromDiscount(priceInr, discountPercentage),
    discountPercentage: Math.round(discountPercentage),
    rating: Number(product.rating || 0),
    stock: Number(product.stock ?? 25),
    thumbnail: product.thumbnail || images[0] || "",
    images,
    reviews: Array.isArray(product.reviews) ? product.reviews : [],
  };
}

// This is only for demo login, it is not real security.
// I encoded the password so it is not saved as plain text.
// In backend project, password will be hashed properly.
function encodePassword(password) {
  return btoa(password);
}

// Sample old orders for order history page.
const sampleOrders = [
  {
    id: "BB-2026-1042",
    placedAt: "2026-12-10T11:24:00.000Z",
    status: "Delivered",
    paymentMethod: "UPI",
    total: 4482,
    items: [
      { id: 918, title: "VoltPack 20000mAh Power Bank", priceInr: 2407, quantity: 1 },
      { id: 917, title: "ClickPro Wireless Mouse", priceInr: 2075, quantity: 1 },
    ],
  },
  {
    id: "BB-2026-1057",
    placedAt: "2026-12-19T16:40:00.000Z",
    status: "Shipped",
    paymentMethod: "Card",
    total: 16517,
    items: [
      { id: 915, title: "PulseFit Smart Watch", priceInr: 16517, quantity: 1 },
    ],
  },
];

export function ShopProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  // Load products from DummyJSON API when the app starts.
  // BharatBazaar sells only electronics, so I fetch only these
  // four electronics categories from the API.
  // If API fails, use backup products from fallbackProducts.js.
  useEffect(() => {
    async function loadProducts() {
      try {
        const electronicsCategories = [
          "smartphones",
          "laptops",
          "tablets",
          "mobile-accessories",
        ];
        let allProducts = [];

        for (const category of electronicsCategories) {
          const response = await fetch(
            `https://dummyjson.com/products/category/${category}`
          );
          if (!response.ok) {
            throw new Error("Product API is not working");
          }
          const data = await response.json();
          allProducts = [...allProducts, ...data.products];
        }

        if (allProducts.length === 0) {
          throw new Error("No products received from API");
        }
        setProducts(allProducts.map(formatProduct));
        setUsingFallback(false);
      } catch (error) {
        console.log("Live products could not load, using backup products.", error);
        setProducts(fallbackProducts.map(formatProduct));
        setUsingFallback(true);
      }
      setProductsLoading(false);
    }

    loadProducts();
  }, []);

  const [cartItems, setCartItems] = useState(() =>
    readStored(STORAGE_KEYS.cart, [])
  );
  useEffect(() => writeStored(STORAGE_KEYS.cart, cartItems), [cartItems]);

  const [wishlistItems, setWishlistItems] = useState(() =>
    readStored(STORAGE_KEYS.wishlist, [])
  );
  useEffect(
    () => writeStored(STORAGE_KEYS.wishlist, wishlistItems),
    [wishlistItems]
  );

  const [currentUser, setCurrentUser] = useState(() =>
    readStored(STORAGE_KEYS.currentUser, null)
  );
  useEffect(() => {
    if (currentUser) writeStored(STORAGE_KEYS.currentUser, currentUser);
    else localStorage.removeItem(STORAGE_KEYS.currentUser);
  }, [currentUser]);

  const [placedOrders, setPlacedOrders] = useState(() =>
    readStored(STORAGE_KEYS.orders, [])
  );
  useEffect(() => writeStored(STORAGE_KEYS.orders, placedOrders), [placedOrders]);

  // New orders first, then sample old orders.
  const orders = [...placedOrders, ...sampleOrders];

  const [appliedPromo, setAppliedPromo] = useState(() =>
    readStored(STORAGE_KEYS.promo, null)
  );
  useEffect(() => {
    if (appliedPromo) writeStored(STORAGE_KEYS.promo, appliedPromo);
    else localStorage.removeItem(STORAGE_KEYS.promo);
  }, [appliedPromo]);

  // Small message shown at the bottom of the screen.
  const [toast, setToast] = useState(null);
  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(null), 2800);
  }

  // Cart functions
  function addToCart(product, quantity = 1, options = {}) {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, 10) }
            : item
        )
      );
    } else {
      setCartItems([
        ...cartItems,
        {
          id: product.id,
          title: product.title,
          brand: product.brand,
          thumbnail: product.thumbnail,
          priceInr: product.priceInr,
          mrpInr: product.mrpInr,
          stock: product.stock,
          quantity,
        },
      ]);
    }

    if (!options.silent) showToast(`Added to cart: ${product.title}`);
  }

  function updateCartQuantity(productId, quantity) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(
      cartItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.min(quantity, 10) }
          : item
      )
    );
  }

  function removeFromCart(productId) {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  }

  function clearCart() {
    setCartItems([]);
    setAppliedPromo(null);
  }

  // Wishlist functions
  function isWishlisted(productId) {
    return wishlistItems.some((item) => item.id === productId);
  }

  function toggleWishlist(product) {
    if (isWishlisted(product.id)) {
      setWishlistItems(
        wishlistItems.filter((item) => item.id !== product.id)
      );
      showToast(`Removed from wishlist: ${product.title}`);
    } else {
      setWishlistItems([...wishlistItems, product]);
      showToast(`Saved to wishlist: ${product.title}`);
    }
  }

  function moveWishlistItemToCart(product) {
    addToCart(product, 1, { silent: true });
    setWishlistItems(wishlistItems.filter((item) => item.id !== product.id));
    showToast(`Moved to cart: ${product.title}`);
  }

  // Promo code functions
  const totals = calculateTotals(cartItems, appliedPromo);

  function applyPromo(code) {
    const result = validatePromo(code, totals.subtotal);
    if (result.error) return result;
    setAppliedPromo(result);
    showToast(`Promo applied: ${result.code} — ${result.label}`);
    return result;
  }

  function removePromo() {
    setAppliedPromo(null);
  }

  // Login and register functions (demo auth with localStorage)
  function register({ name, email, password }) {
    const users = readStored(STORAGE_KEYS.users, []);
    const cleanEmail = email.trim().toLowerCase();

    const alreadyRegistered = users.some((user) => user.email === cleanEmail);
    if (alreadyRegistered) {
      return { error: "An account with this email already exists. Please log in." };
    }

    const newUser = {
      name: name.trim(),
      email: cleanEmail,
      password: encodePassword(password),
    };
    writeStored(STORAGE_KEYS.users, [...users, newUser]);
    setCurrentUser({ name: newUser.name, email: newUser.email });
    return { user: { name: newUser.name, email: newUser.email } };
  }

  function login({ email, password }) {
    const users = readStored(STORAGE_KEYS.users, []);
    const cleanEmail = email.trim().toLowerCase();
    const foundUser = users.find((user) => user.email === cleanEmail);

    if (!foundUser || foundUser.password !== encodePassword(password)) {
      return { error: "Invalid email or password. New here? Please register first." };
    }

    setCurrentUser({ name: foundUser.name, email: foundUser.email });
    return { user: { name: foundUser.name, email: foundUser.email } };
  }

  function logout() {
    setCurrentUser(null);
    showToast("You have been logged out.");
  }

  // Save the order and clear the cart after checkout.
  function placeOrder({ paymentMethod, address }) {
    const order = {
      id: `BB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      placedAt: new Date().toISOString(),
      status: "Processing",
      paymentMethod,
      address,
      total: totals.total,
      items: cartItems.map((item) => ({
        id: item.id,
        title: item.title,
        priceInr: item.priceInr,
        quantity: item.quantity,
      })),
    };
    setPlacedOrders([order, ...placedOrders]);
    clearCart();
    return order;
  }

  const value = {
    products,
    productsLoading,
    usingFallback,
    cartItems,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    wishlistItems,
    isWishlisted,
    toggleWishlist,
    moveWishlistItemToCart,
    currentUser,
    register,
    login,
    logout,
    orders,
    appliedPromo,
    applyPromo,
    removePromo,
    totals,
    placeOrder,
    toast,
    showToast,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

// This hook is used in pages to get shop data easily.
export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used inside <ShopProvider>");
  return context;
}
