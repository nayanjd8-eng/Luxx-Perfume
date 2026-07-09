import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useWishlist } from '../context/WishlistContext';
import { Heart, HeartOff } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart, setIsCartOpen } = useCart();

  return (
    <div className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-12 py-12 md:py-24">
      <h1 className="text-4xl lg:text-5xl font-serif tracking-tight mb-4">Your Wishlist</h1>
      {wishlist.length === 0 ? (
        <div className="text-center py-24">
          <HeartOff className="mx-auto w-12 h-12 text-ink-dim mb-4" />
          <p className="text-ink-dim mb-8 text-sm">Your wishlist is currently empty.</p>
          <Link to="/shop" className="border border-ink px-8 py-3 font-mono text-[11px] uppercase tracking-[0.1em] hover:bg-ink hover:text-bg transition-colors inline-block">
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {wishlist.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="group flex flex-col h-full bg-surface"
            >
              <div className="relative aspect-square overflow-hidden bg-bg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:scale-105 transition-transform duration-700"
                />
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-bg/80 backdrop-blur-sm border border-border hover:bg-bg transition-colors"
                >
                  <Heart className="w-4 h-4 fill-ink" />
                </button>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="mb-4 flex-1">
                  <h3 className="font-serif text-lg leading-tight mb-1">{product.name}</h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-dim">{product.gender} • {product.mood}</p>
                </div>
                <button
                  onClick={() => {
                    addToCart({
                      productId: product.id,
                      name: product.name,
                      size: product.type === 'discovery_set' ? '8ml' : '50ml',
                      price: product.prices[product.type === 'discovery_set' ? '8ml' : '50ml'] || 0,
                      quantity: 1,
                      image: product.image
                    });
                    setIsCartOpen(true);
                  }}
                  className="w-full border border-ink py-2 font-mono text-[10px] uppercase tracking-[0.1em] hover:bg-ink hover:text-bg transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
