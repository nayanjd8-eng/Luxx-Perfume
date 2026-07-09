import React from 'react';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-24">
      <h1 className="text-5xl md:text-6xl font-serif tracking-tight italic mb-12 text-center">About Luxx</h1>
      
      <div className="aspect-video bg-surface mb-16 overflow-hidden border border-border">
        <img 
          src="https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&q=80&w=2000" 
          alt="Perfume creation" 
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>

      <div className="space-y-12 text-ink leading-relaxed text-sm opacity-90">
        <p>
          LUXX was born out of a simple observation: the world of luxury fragrance is often exclusionary, defined by extravagant markups rather than the true cost of the juice inside the bottle.
        </p>
        
        <p>
          We believe that scent is a fundamental right of personal expression. It shouldn't be gated by exorbitant price tags. That's why we set out to create inspired fragrances that match the complexity, longevity, and sillage of the world's most coveted perfumes—without the luxury tax.
        </p>

        <h2 className="text-3xl font-serif italic mt-16 mb-6">Our Process</h2>
        
        <p>
          We work with master perfumers to deconstruct iconic scents and rebuild them using premium ingredients. Our focus is entirely on what goes inside the bottle. No celebrity endorsements, no elaborate packaging—just extraordinary fragrance.
        </p>

        <p>
          Every LUXX creation is hand-blended and macerated to ensure maximum potency and depth. Our 50ml and 100ml offerings are designed to be staples in your daily routine, while our Discovery Sets invite you to explore and find your signature scent without commitment.
        </p>

        <blockquote className="border-l-2 border-accent pl-8 italic text-2xl font-serif my-16 opacity-80">
          "Luxury is in the experience, not the price tag. Scent is memory, and memory belongs to everyone."
        </blockquote>
      </div>
    </div>
  );
}
