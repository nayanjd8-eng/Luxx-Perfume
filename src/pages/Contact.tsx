import React, { useState } from 'react';
import { Send } from 'lucide-react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-16">
      
      <div>
        <h1 className="text-5xl font-serif tracking-tight italic mb-6">Get in Touch</h1>
        <p className="text-sm opacity-80 mb-12 max-w-md">
          Have a question about our fragrances, your order, or just want to say hello? We'd love to hear from you.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Email</h3>
            <a href="mailto:hello@luxxperfumes.com" className="text-sm opacity-80 hover:opacity-100 transition-opacity">hello@luxxperfumes.com</a>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Phone</h3>
            <a href="tel:+919537373192" className="text-sm opacity-80 hover:opacity-100 transition-opacity">+91 9537373192</a>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Address</h3>
            <div className="text-sm opacity-80 leading-relaxed">
              <p>Dared Near Patel Samaj Plot no.41/42,</p>
              <p>Jamnagar, Gujarat - 361012</p>
            </div>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Customer Service Hours</h3>
            <p className="text-sm opacity-80">Monday - Friday: 10AM - 6PM IST</p>
          </div>
        </div>
      </div>

      <div className="bg-surface p-8 md:p-12 border border-border">
        {isSubmitted ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
            <Send size={48} className="text-accent" strokeWidth={1} />
            <h2 className="text-2xl font-serif italic">Message Sent</h2>
            <p className="text-sm opacity-80">We'll get back to you as soon as possible.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Name</label>
              <input 
                type="text" 
                id="name" 
                required
                className="w-full bg-transparent text-ink border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Email</label>
              <input 
                type="email" 
                id="email" 
                required
                className="w-full bg-transparent text-ink border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm"
              />
            </div>
            
            <div>
              <label htmlFor="order" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Order Number (Optional)</label>
              <input 
                type="text" 
                id="order" 
                className="w-full bg-transparent text-ink border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Message</label>
              <textarea 
                id="message" 
                rows={4}
                required
                className="w-full bg-transparent text-ink border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors resize-none text-sm"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full border border-accent px-10 py-4 text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-accent hover:text-bg transition-all mt-8"
            >
              Send Message
            </button>
          </form>
        )}
      </div>

    </div>
  );
}
