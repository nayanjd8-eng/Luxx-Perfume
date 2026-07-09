import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

export default function CartDrawer() {
  const { 
    items, 
    updateQuantity, 
    removeFromCart, 
    isCartOpen, 
    setIsCartOpen,
    subtotal,
    discount,
    total,
    clearCart
  } = useCart();
  
  const [checkoutStatus, setCheckoutStatus] = React.useState<'idle' | 'processing' | 'success'>('idle');

  // Reset status when cart opens/closes
  React.useEffect(() => {
    if (!isCartOpen) {
      setTimeout(() => setCheckoutStatus('idle'), 300);
    }
  }, [isCartOpen]);

  const navigate = useNavigate();
  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] overflow-hidden">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-md"
            onClick={() => setIsCartOpen(false)}
          />

          {/* Drawer */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute inset-y-0 right-0 max-w-md w-full bg-bg border-l border-border shadow-2xl flex flex-col"
          >
            
            {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 className="text-[11px] uppercase tracking-[0.2em] font-bold flex items-center gap-2">
            <ShoppingBag size={16} />
            Your Cart
          </h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-ink/5 rounded-full transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {checkoutStatus === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center h-full text-center gap-6"
            >
              <div className="w-16 h-16 bg-ink text-bg rounded-full flex items-center justify-center">
                <ShoppingBag size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-serif italic mb-2">Order Confirmed</h3>
                <p className="text-sm opacity-60 px-4">Thank you for your purchase. We'll send a confirmation email shortly.</p>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-4 border border-ink px-8 py-3 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-ink hover:text-bg transition-all"
              >
                Continue Shopping
              </button>
            </motion.div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 opacity-60">
              <ShoppingBag size={48} strokeWidth={1} />
              <p className="text-sm">Your cart is currently empty.</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-4 text-[10px] uppercase tracking-[0.2em] font-bold border-b border-[#1A1A1A] pb-1 hover:opacity-50 transition-opacity"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              <AnimatePresence>
                {items.map(item => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    key={item.id} 
                    className="flex gap-4"
                  >
                    <div className="w-24 h-32 bg-bg flex-shrink-0 border border-border">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800';
                      }}
                      className="w-full h-full object-cover mix-blend-multiply" 
                    />
                  </div>
                  <div className="flex flex-col flex-1 py-1">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h3 className="font-serif text-lg leading-tight italic">{item.name}</h3>
                        <p className="text-[10px] uppercase tracking-[0.2em] opacity-60 mt-1">{item.size}</p>
                        {item.description && (
                          <p className="text-[9px] uppercase tracking-widest opacity-40 mt-1 leading-relaxed max-w-[200px]">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="opacity-40 hover:opacity-100 transition-opacity"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center border border-border">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 hover:bg-ink/5 transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-xs font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 hover:bg-ink/5 transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <p className="font-serif text-lg">₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-6 bg-surface">
            <div className="flex flex-col gap-3 mb-6 text-sm">
              <div className="flex justify-between opacity-80">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-dim">Subtotal</span>
                <span className="font-serif">₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-accent font-medium">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-dim">Voucher Discount Applied</span>
                  <span className="font-serif">-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between font-serif text-xl border-t border-border pt-3">
                <span className="text-sm font-sans uppercase tracking-[0.1em] font-bold mt-1">Total</span>
                <span>₹{total}</span>
              </div>
            </div>
            
            <button 
              onClick={handleCheckout}
              disabled={checkoutStatus === 'processing'}
              className="w-full bg-ink text-bg py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-accent hover:text-bg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {checkoutStatus === 'processing' ? 'Processing...' : 'Checkout'}
            </button>
            <p className="text-center opacity-60 text-[10px] uppercase tracking-widest mt-4">
              Shipping & taxes calculated at checkout
            </p>
          </div>
        )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
