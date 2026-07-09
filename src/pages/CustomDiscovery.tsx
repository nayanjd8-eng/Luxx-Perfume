import React, { useState } from 'react';
import { products } from '../data';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Info, ArrowRight, X } from 'lucide-react';

export default function CustomDiscovery() {
  const { addToCart, setIsCartOpen } = useCart();
  const [selectedPerfumes, setSelectedPerfumes] = useState<string[]>([]);
  
  const allPerfumes = products.filter(p => p.type === 'perfume');

  const handleSelect = (id: string) => {
    if (selectedPerfumes.includes(id)) {
      setSelectedPerfumes(prev => prev.filter(p => p !== id));
    } else {
      if (selectedPerfumes.length < 5) {
        setSelectedPerfumes(prev => [...prev, id]);
      }
    }
  };

  const handleRemove = (id: string) => {
    setSelectedPerfumes(prev => prev.filter(p => p !== id));
  };

  const handleAddToCart = () => {
    if (selectedPerfumes.length !== 5) return;
    
    const selectedNames = selectedPerfumes.map(id => {
      const product = products.find(p => p.id === id);
      return product ? product.name : '';
    }).filter(Boolean);

    addToCart({
      productId: 'custom-discovery-5',
      name: `Custom Discovery Set (5x8ml)`,
      size: '8ml',
      price: 730,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?auto=format&fit=crop&q=80&w=800',
      description: `Includes: ${selectedNames.join(', ')}`
    });

    // Reset after adding to cart
    setSelectedPerfumes([]);
    setIsCartOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col-reverse md:flex-row gap-12">
      {/* Left: Perfume Selection */}
      <div className="flex-1">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-serif tracking-tight italic mb-4">Create Your Set</h1>
          <p className="text-sm opacity-80 max-w-xl">
            Select any 5 creations from our archive to build your personal discovery set. Experience our 8ml travel sizes before committing to a full bottle.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {allPerfumes.map((product, index) => {
              const isSelected = selectedPerfumes.includes(product.id);
              const isDisabled = !isSelected && selectedPerfumes.length >= 5;

              return (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.02 }}
                  key={product.id}
                  onClick={() => !isDisabled && handleSelect(product.id)}
                  className={`relative p-6 flex flex-col items-center text-center cursor-pointer transition-all duration-300 border ${
                    isSelected 
                      ? 'border-accent bg-accent text-bg shadow-lg' 
                      : isDisabled 
                        ? 'border-border opacity-40 cursor-not-allowed bg-transparent' 
                        : 'border-border hover:border-accent bg-transparent'
                  }`}
                >
                  <div className="w-24 h-24 mb-4 rounded-full overflow-hidden border border-inherit bg-surface">
                    <motion.img 
                      whileHover={!isDisabled ? { scale: 1.1 } : {}}
                      whileTap={!isDisabled ? { scale: 0.9 } : {}}
                      src={product.image} 
                      alt={product.name} 
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800';
                      }}
                      className="w-full h-full object-cover mix-blend-multiply opacity-80" 
                    />
                  </div>
                  <h3 className="text-xs uppercase tracking-widest font-bold mb-2">{product.name}</h3>
                  {product.mood && (
                    <span className="text-[9px] uppercase tracking-widest opacity-60 mt-auto">{product.mood}</span>
                  )}

                  {isSelected && (
                    <motion.div 
                      initial={{ scale: 0 }} 
                      animate={{ scale: 1 }} 
                      className="absolute top-2 right-2 bg-white text-accent rounded-full p-1"
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Right: Box Builder Sticky */}
      <div className="w-full md:w-80 lg:w-96 shrink-0 relative">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="sticky top-28 bg-bg p-8 border border-border shadow-xl"
        >
          <div className="text-center mb-8 border-b border-border pb-6">
            <h2 className="text-xs uppercase tracking-[0.2em] font-bold mb-2">Your Custom Set</h2>
            <div className="text-3xl font-serif italic mb-2 flex items-center justify-center gap-3">
              <span className="line-through opacity-40 text-xl">₹730</span>
              <span>₹530</span>
            </div>
            <p className="text-[10px] uppercase tracking-widest opacity-60">5 x 8ML Atomizers</p>
          </div>

          <div className="space-y-4 mb-8">
            <AnimatePresence>
              {[0, 1, 2, 3, 4].map(slotIndex => {
                const selectedId = selectedPerfumes[slotIndex];
                const product = selectedId ? products.find(p => p.id === selectedId) : null;

                return (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    key={product ? product.id : `empty-${slotIndex}`} 
                    className={`flex items-center gap-3 p-3 border ${product ? 'border-accent' : 'border-dashed border-accent/30'} transition-all`}
                  >
                    <div className="w-6 h-6 shrink-0 flex items-center justify-center bg-surface text-[10px] font-bold text-accent/50">
                      {slotIndex + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      {product ? (
                        <p className="text-[11px] uppercase tracking-wider font-bold truncate">{product.name}</p>
                      ) : (
                        <p className="text-[10px] uppercase tracking-widest opacity-40">Select a creation</p>
                      )}
                    </div>
                    {product && (
                      <button 
                        onClick={() => handleRemove(product.id)}
                        className="text-accent/40 hover:text-accent transition-colors"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={selectedPerfumes.length !== 5}
            className={`w-full py-4 text-[10px] uppercase tracking-[0.2em] font-bold transition-all flex justify-center items-center gap-2 ${
              selectedPerfumes.length === 5
                ? 'bg-accent text-bg hover:bg-accent/90 shadow-md'
                : 'bg-surface text-accent/40 cursor-not-allowed'
            }`}
          >
            {selectedPerfumes.length === 5 ? 'Add to Cart' : `Select ${5 - selectedPerfumes.length} More`}
            {selectedPerfumes.length === 5 && <ArrowRight size={14} />}
          </button>
          
          <div className="mt-6 flex items-start gap-2 text-[10px] opacity-60 leading-relaxed">
            <Info size={12} className="shrink-0 mt-0.5" />
            <p>Each set includes five 8ml spray atomizers. Includes a ₹200 discount voucher applied at checkout.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
