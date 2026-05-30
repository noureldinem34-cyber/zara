import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useUI } from '../../contexts/UIContext';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { cartCount } = useCart();
  const { openCart, isMenuOpen, openMenu, closeMenu } = useUI();
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Women', path: '/category/women' },
    { name: 'Men', path: '/category/men' },
    { name: 'Kids', path: '/category/kids' },
    { name: 'Accessories', path: '/category/accessories' },
  ];

  return (
    <>
      <header className={cn(
        "fixed top-0 w-full z-40 transition-all duration-300",
        isScrolled ? "bg-white/90 backdrop-blur-md border-b border-neutral-200 py-3" : "bg-transparent py-5 text-white mix-blend-difference hover:mix-blend-normal hover:text-neutral-900 hover:bg-white"
      )}>
        <div className="max-w-screen-2xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center space-x-4 md:hidden">
            <button onClick={openMenu} className="p-2 -ml-2" aria-label="Open menu">
              <Menu className="w-6 h-6" />
            </button>
            <button className="p-2" aria-label="Search">
              <Search className="w-5 h-5" />
            </button>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.path} className="text-xs uppercase tracking-widest font-medium hover:text-neutral-500 transition-colors">
                {link.name}
              </Link>
            ))}
          </nav>

          <Link to="/" className="absolute left-1/2 -translate-x-1/2 font-heading font-bold text-2xl tracking-[0.2em] uppercase">
            Aura
          </Link>

          <div className="flex items-center space-x-2 md:space-x-6">
            <button className="hidden md:block p-2" aria-label="Search">
              <Search className="w-5 h-5 font-normal" />
            </button>
            <button className="hidden md:block p-2" aria-label="Account">
              <User className="w-5 h-5" />
            </button>
            <button className="p-2 relative group" onClick={openCart} aria-label="Cart">
              <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-110" />
              {cartCount > 0 && (
                <span className="absolute bottom-1 right-1 w-3 h-3 bg-red-600 text-[8px] text-white flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-50 bg-white"
          >
            <div className="p-4 flex items-center justify-between border-b border-neutral-100">
              <span className="font-heading font-bold text-xl tracking-[0.2em] uppercase">Aura</span>
              <button onClick={closeMenu} className="p-2">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={closeMenu}
                  className="block text-2xl font-light tracking-wide uppercase"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-8 border-t border-neutral-100 space-y-4">
                <Link to="/account" onClick={closeMenu} className="flex items-center text-sm uppercase tracking-widest text-neutral-500">
                  <User className="w-4 h-4 mr-3" /> Account Log In
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
