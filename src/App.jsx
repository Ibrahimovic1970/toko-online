// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext'; // ✅ Named import
import Header from './components/Header';
import LiveChat from './components/LiveChat';
import Home from './pages/Home';
import ProductsPage from './pages/ProductsPage';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import WishlistPage from './pages/WishlistPage'; // ✅ Tambahkan ini

function App() {
  return (
    <>
      <Header />
      <CartProvider>
        <WishlistProvider> {/* ✅ Wrapper benar */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/produk" element={<ProductsPage />} />
            <Route path="/produk/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/wishlist" element={<WishlistPage />} /> {/* ✅ Tambahkan route */}
          </Routes>
        </WishlistProvider>
      </CartProvider>
      <LiveChat />
    </>
  );
}

export default App;