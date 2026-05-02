import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Login() {
  const [email, setEmail] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      login(email);
      navigate('/orders');
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center py-20 px-4 bg-gray-50 dark:bg-gray-950 transition-colors">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-8">
        <h1 className="text-2xl font-bold tracking-tight uppercase text-black dark:text-white mb-2">Login</h1>
        <p className="text-gray-500 dark:text-gray-400 font-light mb-8 text-sm">Enter your email to view your orders and profile.</p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold tracking-wider uppercase text-gray-500 dark:text-gray-400 mb-2">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              placeholder="you@email.com"
              className="w-full border border-gray-300 dark:border-gray-700 bg-transparent p-4 font-light text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-black text-white dark:bg-white dark:text-black py-4 uppercase tracking-widest text-sm font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
