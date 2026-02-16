
import React, { useState } from 'react';
import { Input } from './Input';
import { Button } from './Button';

interface SignInProps {
  onSwitch: () => void;
  onLogin: (email: string) => void;
}

export const SignIn: React.FC<SignInProps> = ({ onSwitch, onLogin }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onLogin(formData.email);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Email Address"
          type="email"
          icon="fas fa-envelope"
          placeholder="investor@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <Input
          label="Password"
          type="password"
          icon="fas fa-lock"
          placeholder="••••••••"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
        />

        <div className="flex justify-end">
          <button type="button" className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-widest hover:text-white transition-colors">
            Forgot Password?
          </button>
        </div>

        <div className="pt-2">
          <Button 
            type="submit" 
            isLoading={loading}
          >
            AUTHORIZE LOGIN
          </Button>
        </div>
      </form>

      <div className="relative py-2">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/10"></div>
        </div>
        <div className="relative flex justify-center text-[9px] uppercase font-black tracking-widest">
          <span className="bg-[#0a0a0a] px-4 text-white/30">or continue with</span>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={onSwitch}
          className="text-white/40 font-black text-[11px] tracking-widest uppercase hover:text-[#D4AF37] transition-colors group flex items-center justify-center w-full"
        >
          <span>New Investor? Create Account</span>
          <i className="fas fa-arrow-right ml-2 text-[8px] transition-transform group-hover:translate-x-1"></i>
        </button>
      </div>
    </div>
  );
};
