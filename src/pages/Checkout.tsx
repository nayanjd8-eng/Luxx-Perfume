import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Confirmation
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    email: 'customer@example.com', // Added hardcoded for brevity, can be a real field
    phone: '0000000000'
  });
  const [orderId, setOrderId] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (items.length === 0 && step !== 3) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[50vh]">
        <p className="font-mono text-sm tracking-widest uppercase">Your cart is empty.</p>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 2) {
      setIsSubmitting(true);
      try {
        const response = await fetch('/api/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            customerName: `${formData.firstName} ${formData.lastName}`,
            email: formData.email,
            phone: formData.phone,
            address: `${formData.address}, ${formData.city}, ${formData.postalCode}`,
            total: total,
            items: items.map(i => ({ id: i.productId, name: i.name, qty: i.quantity, price: i.price }))
          })
        });
        
        const data = await response.json();
        if (data.success) {
          setOrderId(data.orderId);
          clearCart();
          setStep(step + 1);
        } else {
          alert('Failed to place order.');
        }
      } catch (error) {
        console.error(error);
        alert('An error occurred.');
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setStep(step + 1);
    }
  };

  return (
    <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-12 md:py-24">
      {step < 3 && (
        <div className="flex justify-between items-center mb-12 border-b border-border pb-4">
          <div className={`font-mono text-[10px] uppercase tracking-[0.2em] ${step === 1 ? 'font-bold' : 'text-ink-dim'}`}>1. Shipping</div>
          <div className={`font-mono text-[10px] uppercase tracking-[0.2em] ${step === 2 ? 'font-bold' : 'text-ink-dim'}`}>2. Payment</div>
        </div>
      )}

      {step === 1 && (
        <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleNext} className="space-y-6">
          <h2 className="text-3xl font-serif mb-8">Shipping Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.2em] font-bold mb-2">First Name</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} required className="w-full bg-transparent border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm" />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Last Name</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required className="w-full bg-transparent border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block font-mono text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Address</label>
              <input type="text" name="address" value={formData.address} onChange={handleInputChange} required className="w-full bg-transparent border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm" />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.2em] font-bold mb-2">City</label>
              <input type="text" name="city" value={formData.city} onChange={handleInputChange} required className="w-full bg-transparent border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm" />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Postal Code</label>
              <input type="text" name="postalCode" value={formData.postalCode} onChange={handleInputChange} required className="w-full bg-transparent border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm" />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full bg-transparent border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm" />
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Phone Number</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required className="w-full bg-transparent border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm" />
            </div>
          </div>
          <button type="submit" className="mt-8 bg-ink text-bg px-8 py-3 font-mono text-[11px] uppercase tracking-[0.1em] hover:bg-ink/80 transition-colors w-full md:w-auto">
            Continue to Payment
          </button>
        </motion.form>
      )}

      {step === 2 && (
        <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleNext} className="space-y-6">
          <h2 className="text-3xl font-serif mb-8">Payment Details</h2>
          <div className="space-y-6">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Card Number</label>
              <input type="text" required placeholder="0000 0000 0000 0000" className="w-full bg-transparent border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Expiry Date</label>
                <input type="text" required placeholder="MM/YY" className="w-full bg-transparent border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm" />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] font-bold mb-2">CVC</label>
                <input type="text" required placeholder="123" className="w-full bg-transparent border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm" />
              </div>
            </div>
          </div>
          <div className="mt-12 p-6 bg-surface border border-border">
            <div className="flex justify-between items-center mb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em]">Total to Pay</span>
              <span className="font-serif text-2xl">₹{total}</span>
            </div>
            <button type="submit" disabled={isSubmitting} className="w-full bg-ink text-bg py-4 font-mono text-[11px] uppercase tracking-[0.2em] hover:bg-ink/80 transition-colors disabled:opacity-50">
              {isSubmitting ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        </motion.form>
      )}

      {step === 3 && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-24">
          <h2 className="text-4xl font-serif italic mb-6">Order Confirmed</h2>
          <p className="text-sm text-ink-dim mb-12">Thank you for your purchase. Your order number is {orderId}.</p>
          <button onClick={() => navigate('/shop')} className="border border-ink px-8 py-3 font-mono text-[11px] uppercase tracking-[0.1em] hover:bg-ink hover:text-bg transition-colors">
            Continue Shopping
          </button>
        </motion.div>
      )}
    </div>
  );
}
