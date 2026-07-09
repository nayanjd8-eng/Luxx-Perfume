import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { products, ProductSize, GenderCategory, OccasionCategory, MoodCategory } from '../data';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ShoppingBag, Search, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PerfumeBottle } from '../components/PerfumeBottle';

export default function Shop() {
  const { addToCart, setIsCartOpen, totalItems } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'perfume' | 'discovery_set'>('all');
  const [filterGender, setFilterGender] = useState<GenderCategory | 'All'>('All');
  const [filterOccasion, setFilterOccasion] = useState<OccasionCategory | 'All'>('All');
  const [filterMood, setFilterMood] = useState<MoodCategory | 'All'>('All');

  // State to track selected size per product
  const [selectedSizes, setSelectedSizes] = useState<Record<string, ProductSize>>({});

  const filteredProducts = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        p.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchType = filterType === 'all' || p.type === filterType;
    const matchGender = filterGender === 'All' || p.gender === filterGender || p.gender === 'All';
    const matchOccasion = filterOccasion === 'All' || p.occasion === filterOccasion;
    const matchMood = filterMood === 'All' || p.mood === filterMood;
    
    return matchSearch && matchType && matchGender && matchOccasion && matchMood;
  });

  const categories = {
    gender: ['All', 'Men', 'Women', 'Unisex'],
    occasion: ['All', 'Everyday', 'Evening', 'Date Night', 'Work', 'Special Event'],
    mood: ['All', 'Fresh', 'Mysterious', 'Romantic', 'Bold', 'Elegant']
  };

  const handleSizeSelect = (productId: string, size: ProductSize) => {
    setSelectedSizes(prev => ({ ...prev, [productId]: size }));
  };

  const navigate = useNavigate();

  const handleAddToCart = (product: any) => {
    if (product.id === 'discovery-5') {
      navigate('/custom-set');
      return;
    }

    const size = product.type === 'discovery_set' ? '8ml' : (selectedSizes[product.id] || '50ml');

    addToCart({
      productId: product.id,
      name: product.name,
      size,
      price: product.prices[size] as number,
      quantity: 1,
      image: product.image
    });
    setIsCartOpen(true);
  };

  return (
    <div className="flex-1 flex flex-col xl:grid xl:grid-cols-[280px_1fr] min-h-[calc(100vh-89px)] bg-bg text-ink">
      {/* Mobile Filter Toggle */}
      <div className="xl:hidden p-4 border-b border-border bg-surface flex justify-between items-center shrink-0">
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink font-bold flex items-center gap-2"
        >
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>
        <span className="font-mono text-[10px] text-ink/60 uppercase tracking-widest">{filteredProducts.length} Results</span>
      </div>

      {/* Left Pane (Filters) */}
      <aside className={`${showFilters ? 'flex' : 'hidden'} xl:flex border-b xl:border-b-0 xl:border-r border-border p-6 flex-col gap-8 bg-surface shrink-0 h-auto  `}>
        
        <div className="group">
          <span className="font-mono text-[9.6px] uppercase text-ink/40 block mb-2 tracking-[0.1em]">Search</span>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search catalogue..."
              className="w-full bg-transparent text-ink border border-border p-2 pl-8 font-mono text-[12.8px] focus:outline-none focus:border-accent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink/40" />
          </div>
        </div>

        <div className="group">
          <span className="font-mono text-[9.6px] uppercase text-ink/40 block mb-2 tracking-[0.1em]">Filter_Catalog</span>
          <div className="flex flex-col gap-2">
            {categories.gender.map((g, i) => (
              <button 
                key={g}
                onClick={() => setFilterGender(g as any)}
                className={`font-mono text-[12px] uppercase tracking-[0.1em] text-left py-2 border-b-2 transition-all ${filterGender === g ? 'opacity-100 border-accent text-accent' : 'opacity-50 border-transparent hover:opacity-80'}`}
              >
                0{i + 1}_{g === 'All' ? 'All_Styles' : g}
              </button>
            ))}
          </div>
        </div>

        <div className="group">
          <span className="font-mono text-[9.6px] uppercase text-ink/40 block mb-2 tracking-[0.1em]">Occasion_Type</span>
          <select 
            className="w-full bg-transparent text-ink border border-border p-2 font-mono text-[12.8px] focus:outline-none focus:border-accent"
            value={filterOccasion}
            onChange={(e) => setFilterOccasion(e.target.value as any)}
          >
            {categories.occasion.map(o => <option key={o} value={o} className="bg-bg">{o}</option>)}
          </select>
        </div>

        <div className="group">
          <span className="font-mono text-[9.6px] uppercase text-ink/40 block mb-2 tracking-[0.1em]">Mood_Engine</span>
          <select 
            className="w-full bg-transparent text-ink border border-border p-2 font-mono text-[12.8px] focus:outline-none focus:border-accent"
            value={filterMood}
            onChange={(e) => setFilterMood(e.target.value as any)}
          >
            {categories.mood.map(m => <option key={m} value={m} className="bg-bg">{m}</option>)}
          </select>
        </div>

        <div className="group">
          <span className="font-mono text-[9.6px] uppercase text-ink/40 block mb-2 tracking-[0.1em]">Format_Spec</span>
          <select 
            className="w-full bg-transparent text-ink border border-border p-2 font-mono text-[12.8px] focus:outline-none focus:border-accent"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
          >
            <option value="all" className="bg-bg">All_Formats</option>
            <option value="perfume" className="bg-bg">Perfumes</option>
            <option value="discovery_set" className="bg-bg">Discovery_Sets</option>
          </select>
        </div>

        <div className="border border-dashed border-accent p-4 mt-auto">
          <span className="font-mono text-[12px] text-accent block tracking-[0.1em]">Promotion_Detected</span>
          <p className="font-sans text-[12px] mt-2 opacity-80">Buy any 2 products and save ₹100</p>
        </div>
      </aside>

      {/* Center Pane (Content Area) */}
      <section className="p-6 h-auto  ">
        <span className="font-mono text-[9.6px] uppercase text-ink/40 block mb-2 tracking-[0.1em]">View / Collection_01</span>
        <h2 className="font-serif text-[40px] leading-none mb-6">Catalogue</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-border border border-border">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => {
              const isPerfume = product.type === 'perfume';
              const currentSize = isPerfume ? (selectedSizes[product.id] || '50ml') : '8ml';
              const currentPrice = product.prices[currentSize];
              const inWishlist = isInWishlist(product.id);
              
              return (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  key={product.id} 
                  className="bg-bg p-6 flex flex-col gap-4 relative group"
                >
                  <button 
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product); }}
                    className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-bg/80 backdrop-blur-sm border border-border hover:bg-bg transition-colors"
                  >
                    <Heart size={14} className={inWishlist ? "fill-accent text-accent" : "text-ink"} />
                  </button>                  <div className="flex justify-start items-start mb-2 gap-2">
                    {product.id === 'discovery-5' ? (
                      <>
                        <span className="font-mono text-[12px] uppercase tracking-[0.1em] bg-border px-2 py-1 rounded-sm min-w-[60px] text-center line-through opacity-40">₹730</span>
                        <span className="font-mono text-[12px] uppercase tracking-[0.1em] bg-accent text-bg px-2 py-1 rounded-sm min-w-[60px] text-center">₹530</span>
                      </>
                    ) : product.id === 'discovery-30' ? (
                      <>
                        <span className="font-mono text-[12px] uppercase tracking-[0.1em] bg-border px-2 py-1 rounded-sm min-w-[60px] text-center line-through opacity-40">₹4320</span>
                        <span className="font-mono text-[12px] uppercase tracking-[0.1em] bg-accent text-bg px-2 py-1 rounded-sm min-w-[60px] text-center">₹3000</span>
                      </>
                    ) : (
                      <span className="font-mono text-[12px] uppercase tracking-[0.1em] bg-border px-2 py-1 rounded-sm min-w-[60px] text-center">₹{currentPrice}</span>
                    )}
                  </div>
                  <div className="aspect-square bg-[#18181b] flex items-center justify-center relative overflow-hidden group">
                    {isPerfume ? (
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
                  
                  <h3 className="font-sans text-[16px] font-semibold">{product.name}</h3>
                  <p className="font-sans text-[11px] text-ink-dim leading-relaxed line-clamp-3">{product.description}</p>
                  
                  {isPerfume && (
                    <div className="flex gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
                      {['50ml', '100ml'].map((size) => (
                        <button
                          key={size}
                          onClick={() => handleSizeSelect(product.id, size as ProductSize)}
                          className={`px-2 py-1 border transition-colors ${
                            currentSize === size 
                              ? 'border-accent text-accent' 
                              : 'border-transparent text-ink-dim hover:text-ink hover:border-ink/20'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  )}
                  
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-accent text-black font-mono font-bold text-[12px] uppercase tracking-[0.1em] py-3 mt-auto hover:brightness-110 transition-all"
                  >
                    {product.id === 'discovery-5' ? 'Select Perfumes' : 'Add to Cart'}
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredProducts.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="col-span-full py-20 text-center font-mono text-sm text-ink-dim uppercase tracking-[0.1em]"
            >
              No creations found.
            </motion.div>
          )}
        </div>
      </section>

      
    </div>
  );
}
