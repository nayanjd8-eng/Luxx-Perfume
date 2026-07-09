import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';
import { useReviews } from '../context/ReviewContext';
import { useWishlist } from '../context/WishlistContext';
import { Heart } from 'lucide-react';
import { products, ProductSize, Product } from '../data';
import { PerfumeBottle } from '../components/PerfumeBottle';

export default function Home() {
  const { addToCart, setIsCartOpen } = useCart();
  const { reviews } = useReviews();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Get top 4 perfumes (excluding discovery sets)
  const featuredProducts = products.filter(p => p.type === 'perfume').slice(0, 4);

  const handleAddToCart = (product: Product, size: ProductSize = '50ml') => {
    const price = product.prices[size];
    if (price === null) return;
    
    addToCart({
      productId: product.id,
      name: product.name,
      size,
      price,
      quantity: 1,
      image: product.image
    });
    setIsCartOpen(true);
  };

  return (
    <div className="flex-1 flex flex-col bg-bg text-ink">
      <div className="flex flex-col lg:grid lg:grid-cols-12 min-h-[calc(100vh-89px)] border-b border-border">
        {/* Hero Feature: Image & Primary Statement */}
        <section className="lg:col-span-5 relative border-b lg:border-b-0 lg:border-r border-border flex-shrink-0 min-h-[60vh] lg:min-h-[80vh] bg-surface flex flex-col">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <motion.img 
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800" 
              alt="Perfume" 
              className="w-full h-full object-cover mix-blend-multiply opacity-50 grayscale brightness-[0.8]"
            />
          </div>
          <div className="relative z-10 flex flex-col justify-end p-6 sm:p-8 lg:p-12 bg-gradient-to-t from-bg via-bg/20 to-transparent flex-1 pointer-events-none">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="font-mono text-[10px] uppercase tracking-[0.2em] mb-4 text-accent"
            >
              The Signature Series
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[16px] min-[375px]:text-[20px] sm:text-4xl lg:text-5xl font-serif leading-[1.1] mb-6 uppercase"
            >
              Inspired Luxury.<br/>Democratized.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-[13px] leading-[1.6] text-ink-dim max-w-sm mb-10"
            >
              30 meticulously crafted scents inspired by global icons. High-end olfactory art without the prestige markup.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="relative z-20 pointer-events-auto mt-2">
              <Link to="/shop" className="w-fit border border-ink text-ink px-8 py-3 font-mono text-[11px] uppercase tracking-[0.1em] hover:bg-ink hover:text-bg transition-colors inline-block cursor-pointer">
                Explore Collection
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Content Grid */}
        <section className="lg:col-span-7 flex flex-col min-h-0">
          {/* Top Row: Discovery Sets */}
          <div className="flex flex-col sm:flex-row flex-1 border-b border-border">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="p-8 lg:p-12 border-b sm:border-b-0 sm:border-r border-border flex-1 flex flex-col bg-surface"
            >
              <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent mb-6">The Starter Set</h3>
              <div className="text-4xl font-serif mb-2 flex items-baseline flex-wrap gap-3">
                <span className="line-through opacity-40 text-2xl">₹730.00</span>
                <span>₹530.00</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-dim mb-6">5 x 8ML Discovery Set</p>
              <ul className="text-[12px] space-y-2 text-ink-dim flex-1 min-h-[80px]">
                <li>• Choose any 5 scents</li>
                <li>• Portable travel atomizers</li>
                <li>• Includes ₹200 discount voucher on this purchase</li>
              </ul>
              <Link 
                to="/custom-set"
                className="mt-8 border border-ink text-ink px-6 py-3 font-mono text-[10px] uppercase tracking-[0.1em] hover:bg-ink hover:text-bg transition-colors w-fit block text-center"
              >
                Create Your Set
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="p-8 lg:p-12 bg-accent text-bg flex-1 flex flex-col"
            >
              <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] font-bold mb-6">The Master Library</h3>
              <div className="text-4xl font-serif mb-2 flex items-baseline flex-wrap gap-3">
                <span className="line-through opacity-40 text-2xl">₹4320.00</span>
                <span>₹3000.00</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-80 mb-6">Full 30 x 8ML Archive</p>
              <p className="text-[12px] font-medium opacity-80 flex-1 min-h-[80px]">
                Experience the entire Luxx collection. The ultimate discovery for the fragrance connoisseur.
              </p>
              <button 
                onClick={() => {
                  addToCart({ productId: 'discovery-30', name: 'The Complete Library - 30 Perfumes', size: '8ml', price: 3000, quantity: 1, image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=800' });
                  setIsCartOpen(true);
                }}
                className="mt-8 border border-bg px-6 py-3 font-mono text-[10px] uppercase tracking-[0.1em] font-bold hover:bg-bg hover:text-accent transition-colors w-fit"
              >
                Add to Cart
              </button>
            </motion.div>
          </div>

          {/* Bottom Row: Sizes & Reviews */}
          <div className="flex flex-col sm:flex-row flex-1">
            {/* Pricing Table */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="p-8 lg:p-12 flex-1 flex flex-col border-b sm:border-b-0 sm:border-r border-border bg-surface"
            >
              <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent mb-8">Editions & Pricing</h3>
              <div className="space-y-6 flex-1">
                <div className="flex justify-between items-end border-b border-border pb-2">
                  <span className="font-mono text-[12px] uppercase tracking-[0.1em]">50 ML</span>
                  <span className="text-lg font-serif">₹900.00</span>
                </div>
                <div className="flex justify-between items-end border-b border-border pb-2">
                  <span className="font-mono text-[12px] uppercase tracking-[0.1em]">100 ML</span>
                  <span className="text-lg font-serif">₹1700.00</span>
                </div>
              </div>
              <div className="mt-8 pt-4">
                <Link to="/shop" className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-dim hover:text-accent transition-colors">
                  View Catalog →
                </Link>
              </div>
            </motion.div>

            {/* Genuine Reviews */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="p-8 lg:p-12 flex-1"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent">Verified Feed</h3>
                <Link to="/reviews" className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink-dim hover:text-accent transition-colors">All Reviews</Link>
              </div>
              <div className="space-y-8">
                {reviews.slice(0, 2).map(review => (
                  <blockquote key={review.id} className="relative">
                    <p className="text-[13px] leading-[1.6] text-ink-dim mb-3">"{review.content}"</p>
                    <cite className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink">— {review.author}</cite>
                  </blockquote>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* NEW: Featured Products Section to enhance e-commerce feel */}
      <section className="py-16 px-6 lg:px-12 bg-bg border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-dim block mb-2">Bestsellers</span>
              <h2 className="text-3xl font-serif">Featured Perfumes</h2>
            </div>
            <Link to="/shop" className="font-mono text-[11px] uppercase tracking-[0.1em] border border-border px-4 py-2 hover:border-accent hover:text-accent transition-all hidden sm:block">
              Shop All
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-border border border-border">
            {featuredProducts.map((product, index) => {
              const inWishlist = isInWishlist(product.id);
              
              return (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  key={product.id} 
                  className="bg-bg p-6 flex flex-col gap-4 relative group"
                >
                  <button 
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product); }}
                    className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-bg/80 backdrop-blur-sm border border-border hover:bg-bg transition-colors"
                  >
                    <Heart size={14} className={inWishlist ? "fill-accent text-accent" : "text-ink"} />
                  </button>
                  <div className="flex justify-start items-start mb-2 gap-2">
                    <span className="font-mono text-[12px] uppercase tracking-[0.1em] bg-border px-2 py-1 rounded-sm min-w-[60px] text-center">₹900</span>
                  </div>
                  <div className="aspect-square bg-[#18181b] flex items-center justify-center relative overflow-hidden group">
                    {product.type === 'perfume' ? (
                      <div className="absolute inset-0">
                        <PerfumeBottle name={product.name} notes={product.notes} index={index} image={product.image} />
                      </div>
                    ) : (
                      <motion.div 
                        className="relative w-full h-full flex items-center justify-center p-8"
                      >
                        <motion.img 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          src={product.image} 
                          alt={product.name} 
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800';
                          }}
                          className="w-full h-full object-contain grayscale-0 lg:grayscale lg:group-hover:grayscale-0 transition-all duration-300"
                        />
                      </motion.div>
                    )}
                  </div>
                  
                  <h3 className="font-sans text-[16px] font-semibold mt-2">{product.name}</h3>
                  <p className="font-sans text-[11px] text-ink-dim leading-relaxed line-clamp-2">{product.description}</p>
                  
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-accent text-black font-mono font-bold text-[12px] uppercase tracking-[0.1em] py-3 mt-auto hover:brightness-110 transition-all"
                  >
                    Add to Cart
                  </button>
                </motion.div>
              );
            })}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Link to="/shop" className="font-mono text-[11px] uppercase tracking-[0.1em] border border-border px-6 py-3 inline-block hover:border-accent hover:text-accent transition-all w-full">
              Shop All Perfumes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
