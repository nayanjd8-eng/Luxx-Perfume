import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, isLogin ? 'User' : name);
    navigate('/');
  };

  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-surface min-h-[calc(100vh-89px)]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-bg p-8 md:p-12 border border-border"
      >
        <h1 className="text-3xl font-serif tracking-tight italic mb-8 text-center">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Name</label>
              <input 
                type="text" 
                required 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm"
              />
            </div>
          )}
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Email</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Password</label>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-border py-2 px-2 focus:outline-none focus:border-accent transition-colors text-sm"
            />
          </div>
          <button 
            type="submit"
            className="w-full border border-ink py-4 font-mono text-[11px] uppercase tracking-[0.2em] hover:bg-ink hover:text-bg transition-colors mt-8"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>
        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-dim hover:text-accent transition-colors"
          >
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
