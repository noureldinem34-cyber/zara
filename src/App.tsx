import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartDrawer from './components/layout/CartDrawer';
import Home from './pages/Home';
import Category from './pages/Category';
import Product from './pages/Product';
import Checkout from './pages/Checkout';
import { CartProvider } from './contexts/CartContext';
import { UIProvider } from './contexts/UIContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <CartProvider>
        <UIProvider>
          <div className="flex flex-col min-h-screen relative font-sans">
            <ScrollToTop />
            <Navbar />
            <CartDrawer />
            
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/category/:categoryId" element={<Category />} />
                <Route path="/product/:productId" element={<Product />} />
                <Route path="/checkout" element={<Checkout />} />
              </Routes>
            </main>
            
            <Footer />
          </div>
        </UIProvider>
      </CartProvider>
    </Router>
  );
}
