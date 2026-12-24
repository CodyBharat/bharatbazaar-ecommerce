import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { ShopProvider, useShop } from "./context/ShopContext";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Orders from "./pages/Orders";
import ProductDetails from "./pages/ProductDetails";
import Products from "./pages/Products";
import Register from "./pages/Register";
import Wishlist from "./pages/Wishlist";

// This takes the page to the top when the route changes.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

// This message shows only when products are loaded from the backup data.
function FallbackNotice() {
  const { usingFallback, productsLoading } = useShop();
  if (productsLoading || !usingFallback) return null;
  return (
    <div className="fallback-notice" role="status">
      The live products could not load, so backup products are showing.
      You can still use the full website.
    </div>
  );
}

// Small message at the bottom, for example "Added to cart".
function Toast() {
  const { toast } = useShop();
  if (!toast) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      {toast}
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <ScrollToTop />
      <Header />
      <FallbackNotice />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <Toast />
    </ShopProvider>
  );
}
