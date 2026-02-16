
import React, { useState } from 'react';
import { Input } from './Input';
import { Button } from './Button';
import { Modal } from './Modal';

interface SignUpProps {
  onSwitch: () => void;
  onRegister: (name: string, phone: string, email: string) => void;
}

type ModalType = 'terms' | 'privacy' | null;

export const SignUp: React.FC<SignUpProps> = ({ onSwitch, onRegister }) => {
  const [loading, setLoading] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [formData, setFormData] = useState({ 
    fullName: '', 
    phone: '', 
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onRegister(formData.fullName, formData.phone, formData.email);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Investor Full Name"
          type="text"
          icon="fas fa-user-tie"
          placeholder="Enter legal name"
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          required
        />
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
          label="Active Phone Number"
          type="tel"
          icon="fas fa-phone"
          placeholder="0XX XXX XXXX"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          required
        />
        <Input
          label="Access Password"
          type="password"
          icon="fas fa-lock"
          placeholder="Min 8 characters"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
        />
        <Input
          label="Verify Password"
          type="password"
          icon="fas fa-shield-check"
          placeholder="Repeat password"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          required
        />

        <div className="flex items-center space-x-3 py-1">
          <input
            id="terms"
            type="checkbox"
            className="w-4 h-4 rounded-md border-white/10 bg-white/5 text-[#D4AF37] focus:ring-[#D4AF37] focus:ring-offset-0 transition-all"
            required
          />
          <label htmlFor="terms" className="text-[10px] text-white/40 font-medium leading-snug">
            I agree to the <button type="button" onClick={() => setActiveModal('terms')} className="text-[#D4AF37] font-bold hover:underline">Terms</button> and <button type="button" onClick={() => setActiveModal('privacy')} className="text-[#D4AF37] font-bold hover:underline">Auditing Policy</button>
          </label>
        </div>

        <Button type="submit" isLoading={loading}>
          INITIALIZE ACCOUNT
        </Button>
      </form>

      <div className="text-center">
        <button
          onClick={onSwitch}
          className="text-white/40 hover:text-[#D4AF37] transition-colors text-[11px] font-bold uppercase tracking-widest flex items-center justify-center w-full group"
        >
          <span>Already registered? Log in</span>
          <i className="fas fa-chevron-right ml-2 text-[8px] transition-transform group-hover:translate-x-1"></i>
        </button>
      </div>

      <Modal isOpen={activeModal === 'terms'} onClose={() => setActiveModal(null)} title="Investment Terms">
        <div className="text-xs space-y-4">
          <p className="font-bold text-[#D4AF37]">1. Portfolio Management</p>
          <p>Gold Option Global provides institutional-grade digital asset management. All investments are locked for the specified duration.</p>
          <p className="font-bold text-[#D4AF37]">2. Asset Custody</p>
          <p>Clients maintain full transparency over their assigned asset pools while locked for yield generation.</p>
        </div>
      </Modal>

      <Modal isOpen={activeModal === 'privacy'} onClose={() => setActiveModal(null)} title="Security Protocol">
        <div className="text-xs space-y-4">
          <p className="font-bold text-[#D4AF37]">1. Data Encryption</p>
          <p>All sensitive information is stored using AES-256 military-grade encryption standards.</p>
          <p className="font-bold text-[#D4AF37]">2. Fund Safety</p>
          <p>Client assets are held in diversified cold-storage vaults to ensure maximum protection against unauthorized access.</p>
        </div>
      </Modal>
    </div>
  );
};
