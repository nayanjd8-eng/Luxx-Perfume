import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Review } from '../types';

interface ReviewContextType {
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;
  removeReview: (id: string) => void;
  isAdmin: boolean;
  setIsAdmin: (isAdmin: boolean) => void;
}

const initialReviews: Review[] = [
  {
    id: '1',
    author: 'Sarah M.',
    rating: 5,
    content: 'Absolutely incredible. The Baccarat Whisper smells identical to the original but lasts even longer on my skin. Will definitely be purchasing the 100ml next time!',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString()
  },
  {
    id: '2',
    author: 'Rahul D.',
    rating: 4,
    content: 'Got the 5 perfume discovery set. Great way to test them out. Santal 33 Essence is my favorite.',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString()
  },
  {
    id: '3',
    author: 'Priya K.',
    rating: 5,
    content: 'Premium packaging, premium scent, fraction of the price. The customer service was also very helpful when I had a question about my order.',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString()
  }
];

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export function ReviewProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('luxx_reviews');
    return saved ? JSON.parse(saved) : initialReviews;
  });
  
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    localStorage.setItem('luxx_reviews', JSON.stringify(reviews));
  }, [reviews]);

  const addReview = (newReview: Omit<Review, 'id' | 'date'>) => {
    const review: Review = {
      ...newReview,
      id: Math.random().toString(36).substring(7),
      date: new Date().toISOString()
    };
    setReviews(current => [review, ...current]);
  };

  const removeReview = (id: string) => {
    setReviews(current => current.filter(r => r.id !== id));
  };

  return (
    <ReviewContext.Provider value={{
      reviews, addReview, removeReview, isAdmin, setIsAdmin
    }}>
      {children}
    </ReviewContext.Provider>
  );
}

export function useReviews() {
  const context = useContext(ReviewContext);
  if (context === undefined) {
    throw new Error('useReviews must be used within a ReviewProvider');
  }
  return context;
}
