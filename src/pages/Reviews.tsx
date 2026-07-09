import React, { useState } from 'react';
import { useReviews } from '../context/ReviewContext';
import { Trash2, Star, ShieldCheck } from 'lucide-react';

export default function Reviews() {
  const { reviews, addReview, removeReview, isAdmin, setIsAdmin } = useReviews();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newReview, setNewReview] = useState({ author: '', rating: 5, content: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addReview(newReview);
    setNewReview({ author: '', rating: 5, content: '' });
    setIsFormOpen(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-12 py-12 md:py-24 flex-1 w-full">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h1 className="text-5xl font-serif mb-4 uppercase">Verified Feed</h1>
          <p className="font-sans text-[13px] opacity-80 max-w-md">Real experiences from our community.</p>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={() => setIsAdmin(!isAdmin)}
            className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] font-bold px-4 py-2 border transition-colors ${
              isAdmin ? 'bg-accent text-black border-accent' : 'border-border opacity-60 hover:opacity-100 hover:border-accent'
            }`}
          >
            <ShieldCheck size={14} />
            Admin Mode {isAdmin ? 'ON' : 'OFF'}
          </button>
          
          <button 
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="font-mono text-[10px] uppercase tracking-[0.1em] font-bold border border-accent px-6 py-2 hover:bg-accent hover:text-black transition-all"
          >
            {isFormOpen ? 'Cancel' : 'Write a Review'}
          </button>
        </div>
      </div>

      {/* Review Form */}
      {isFormOpen && (
        <div className="bg-surface p-8 mb-16 border border-border">
          <h2 className="text-2xl font-serif mb-6 uppercase">Share Your Experience</h2>
          <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.1em] font-bold mb-2">Name</label>
              <input 
                type="text" 
                required
                value={newReview.author}
                onChange={e => setNewReview({...newReview, author: e.target.value})}
                className="w-full bg-bg border border-border px-4 py-2 focus:outline-none focus:border-accent text-sm"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.1em] font-bold mb-2">Rating</label>
              <div className="flex gap-2">
                {[1,2,3,4,5].map(num => (
                  <button 
                    type="button"
                    key={num}
                    onClick={() => setNewReview({...newReview, rating: num})}
                    className={`${newReview.rating >= num ? 'text-accent' : 'text-border'}`}
                  >
                    <Star size={24} fill={newReview.rating >= num ? 'currentColor' : 'none'} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.1em] font-bold mb-2">Review</label>
              <textarea 
                required
                rows={4}
                value={newReview.content}
                onChange={e => setNewReview({...newReview, content: e.target.value})}
                className="w-full bg-bg border border-border px-4 py-2 focus:outline-none focus:border-accent resize-none text-sm"
              ></textarea>
            </div>
            <button 
              type="submit"
              className="border border-accent px-10 py-4 font-mono text-[11px] uppercase tracking-[0.1em] font-bold hover:bg-accent hover:text-black transition-all"
            >
              Submit Review
            </button>
          </form>
        </div>
      )}

      {/* Reviews List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-border border border-border">
        {reviews.map(review => (
          <div key={review.id} className="p-10 bg-bg relative group flex flex-col">
            {isAdmin && (
              <button 
                onClick={() => removeReview(review.id)}
                className="absolute top-4 right-4 text-red-500 hover:text-red-700 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                title="Remove Review"
              >
                <Trash2 size={18} />
              </button>
            )}
            
            <div className="flex gap-1 mb-6 text-accent">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < review.rating ? 'currentColor' : 'none'} className={i < review.rating ? '' : 'text-border'} />
              ))}
            </div>
            
            <p className="font-sans text-[13px] leading-[1.6] mb-8 flex-1 opacity-80">"{review.content}"</p>
            
            <div className="flex justify-between items-center mt-auto border-t border-border pt-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent">{review.author}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-40">{new Date(review.date).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>
      
      {reviews.length === 0 && (
        <div className="text-center py-24 opacity-60 font-mono text-sm uppercase tracking-[0.1em]">
          <p>No reviews yet.</p>
        </div>
      )}
    </div>
  );
}
