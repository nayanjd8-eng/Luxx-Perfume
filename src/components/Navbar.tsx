import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Heart, User, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { items, setIsCartOpen } = useCart();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const { user, logout } = useAuth();
  const { wishlistCount } = useWishlist();
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="flex justify-between items-center px-6 h-16 border-b border-border bg-transparent z-40 shrink-0 relative">
      <Link to="/" className="font-serif text-xl uppercase font-extrabold text-accent">
        LUXX PERFUMES
      </Link>
      
      {/* Desktop Links */}
      <nav className="hidden lg:flex gap-8 items-center">
        <Link to="/" className={`font-mono text-[12px] font-medium uppercase tracking-[0.1em] transition-all ${location.pathname === '/' ? 'text-bg bg-accent px-3 py-1.5' : 'text-ink hover:text-accent'}`}>Home</Link>
        <Link to="/shop" className={`font-mono text-[12px] font-medium uppercase tracking-[0.1em] transition-all ${location.pathname.startsWith('/shop') ? 'text-bg bg-accent px-3 py-1.5' : 'text-ink hover:text-accent'}`}>Shop</Link>
        <Link to="/custom-set" className={`font-mono text-[12px] font-medium uppercase tracking-[0.1em] transition-all ${location.pathname.startsWith('/custom-set') ? 'text-bg bg-accent px-3 py-1.5' : 'text-ink hover:text-accent'}`}>Create Your Set</Link>
        <Link to="/about" className={`font-mono text-[12px] font-medium uppercase tracking-[0.1em] transition-all ${location.pathname.startsWith('/about') ? 'text-bg bg-accent px-3 py-1.5' : 'text-ink hover:text-accent'}`}>Story</Link>
        <Link to="/contact" className={`font-mono text-[12px] font-medium uppercase tracking-[0.1em] transition-all ${location.pathname.startsWith('/contact') ? 'text-bg bg-accent px-3 py-1.5' : 'text-ink hover:text-accent'}`}>Support</Link>
        {user?.isAdmin && (
          <Link to="/admin" className={`font-mono text-[12px] font-medium uppercase tracking-[0.1em] transition-all ${location.pathname.startsWith('/admin') ? 'text-bg bg-accent px-3 py-1.5' : 'text-ink hover:text-accent'}`}>Admin</Link>
        )}
      </nav>

      {/* Utilities */}
      <div className="flex items-center gap-4 md:gap-6">
        <Link to="/wishlist" className="hidden sm:flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.1em] hover:text-accent transition-colors">
          <Heart size={16} /> <span className="opacity-50">[{wishlistCount}]</span>
        </Link>
        {user ? (
          <div className="hidden sm:flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.1em]">
            <span className="text-accent">{user.name}</span>
            <button onClick={logout} className="hover:text-accent transition-colors">
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <Link to="/login" className="hidden sm:flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.1em] hover:text-accent transition-colors">
            <User size={16} /> <span className="hidden md:inline">Sign In</span>
          </Link>
        )}
        <button 
          onClick={() => setIsCartOpen(true)}
          className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.1em] hover:text-accent transition-colors"
        >
          <ShoppingBag size={16} /> <span className="opacity-50">[{totalItems}]</span>
        </button>
        <button 
          className="lg:hidden text-ink"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <>
          <div className="lg:hidden fixed inset-0 top-16 bg-black/60 backdrop-blur-sm z-40" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="lg:hidden fixed top-16 right-0 bottom-0 w-64 bg-[#111113] border-l border-border py-8 px-6 shadow-2xl flex flex-col gap-6 font-mono text-[11px] uppercase tracking-[0.1em] z-50 overflow-y-auto">
            <Link to="/" className={`transition-all ${location.pathname === '/' ? 'text-bg bg-accent px-4 py-2 w-fit' : 'text-ink hover:text-accent'}`}>Home</Link>
            <Link to="/shop" className={`transition-all ${location.pathname.startsWith('/shop') ? 'text-bg bg-accent px-4 py-2 w-fit' : 'text-ink hover:text-accent'}`}>Shop</Link>
            <Link to="/custom-set" className={`transition-all ${location.pathname.startsWith('/custom-set') ? 'text-bg bg-accent px-4 py-2 w-fit' : 'text-ink hover:text-accent'}`}>Create Your Set</Link>
            <Link to="/about" className={`transition-all ${location.pathname.startsWith('/about') ? 'text-bg bg-accent px-4 py-2 w-fit' : 'text-ink hover:text-accent'}`}>Story</Link>
            <Link to="/contact" className={`transition-all ${location.pathname.startsWith('/contact') ? 'text-bg bg-accent px-4 py-2 w-fit' : 'text-ink hover:text-accent'}`}>Support</Link>
            {user?.isAdmin && (
              <Link to="/admin" className={`transition-all ${location.pathname.startsWith('/admin') ? 'text-bg bg-accent px-4 py-2 w-fit' : 'text-ink hover:text-accent'}`}>Admin Panel</Link>
            )}
            <div className="h-px bg-border w-full my-2"></div>
            <Link to="/wishlist" className="flex items-center gap-2 text-ink hover:text-accent transition-colors">
              <Heart size={16} /> Wishlist ({wishlistCount})
            </Link>
            {user ? (
              <div className="flex flex-col gap-4">
                <span className="text-accent">Signed in as {user.name}</span>
                <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="text-left flex items-center gap-2 hover:text-accent transition-colors">
                  <LogOut size={16} /> Sign Out
                </button>
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-2 text-ink hover:text-accent transition-colors">
                <User size={16} /> Sign In
              </Link>
            )}
          </div>
        </>
      )}
    </header>
  );
}
