
import React from 'react';
import { Button } from './Button';

interface Investment {
  title: string;
  price: string;
  revenue: string;
  daily: string;
  total: string;
  image: string;
  tag?: string;
}

interface ConfirmInvestModalProps {
  isOpen: boolean;
  onClose: () => void;
  investment: Investment | null;
  balance: number;
  onConfirm: () => void;
  onRecharge: () => void;
}

export const ConfirmInvestModal: React.FC<ConfirmInvestModalProps> = ({ 
  isOpen, 
  onClose, 
  investment, 
  balance, 
  onConfirm,
  onRecharge
}) => {
  if (!isOpen || !investment) return null;

  const priceNum = parseFloat(investment.price);
  const hasEnoughFunds = balance >= priceNum;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300"
        onClick={onClose}
      ></div>
      
      {/* Modal Container */}
      <div className="relative bg-[#0a0a0a] w-full max-md rounded-[2.5rem] shadow-[0_32px_128px_rgba(0,0,0,1)] overflow-hidden flex flex-col transform transition-all animate-in zoom-in-95 duration-500 border border-white/10 border-t-4 border-t-[#D4AF37]">
        
        {/* Header with Image Background */}
        <div className="relative h-48 overflow-hidden">
          <img src={investment.image} alt={investment.title} className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent"></div>
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white/60 hover:text-white transition-all border border-white/10"
          >
            <i className="fas fa-times"></i>
          </button>
          
          <div className="absolute bottom-6 left-8">
            <div className="bg-[#D4AF37] text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-2 inline-block shadow-lg">
              {investment.tag}
            </div>
            <h3 className="text-2xl font-black text-white uppercase tracking-tight">{investment.title}</h3>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* ROI Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-1">
              <span className="text-[10px] text-white/40 font-black uppercase tracking-widest">Daily Revenue</span>
              <p className="text-xl font-black text-[#D4AF37]">GHS {investment.daily}</p>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-1">
              <span className="text-[10px] text-white/40 font-black uppercase tracking-widest">Cycle Period</span>
              <p className="text-xl font-black text-white">{investment.revenue}</p>
            </div>
          </div>

          {/* Investment Summary */}
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-white/40 text-[11px] font-bold uppercase tracking-widest">Purchase Price</span>
              <span className="text-white font-black text-lg">GHS {investment.price}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-white/40 text-[11px] font-bold uppercase tracking-widest">Total Net Profit</span>
              <span className="text-[#3d8c40] font-black text-lg">GHS {investment.total}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-[#D4AF37] text-[11px] font-black uppercase tracking-[0.2em]">Wallet Balance</span>
              <span className={`font-black text-lg ${hasEnoughFunds ? 'text-white' : 'text-red-500 animate-pulse'}`}>
                GHS {balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Action Button */}
          {hasEnoughFunds ? (
            <div className="space-y-4 pt-4">
              <Button onClick={onConfirm}>
                INVEST NOW
              </Button>
              <p className="text-center text-[9px] text-white/20 font-bold uppercase tracking-[0.2em]">
                By confirming, you agree to the 30-day lock period.
              </p>
            </div>
          ) : (
            <div className="space-y-4 pt-4">
              <div className="bg-red-500/10 p-4 rounded-2xl border border-red-500/20 flex items-center space-x-4 mb-6">
                <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center text-red-500">
                  <i className="fas fa-wallet"></i>
                </div>
                <div className="flex-1">
                  <p className="text-red-500 text-[10px] font-black uppercase tracking-widest">Insufficient Funds</p>
                  <p className="text-red-500/60 text-[9px] font-medium leading-tight mt-0.5">Please recharge GHS {(priceNum - balance).toFixed(2)} more.</p>
                </div>
              </div>
              <Button onClick={onRecharge} className="!from-[#D4AF37] !to-[#B8860B]">
                RECHARGE NOW
              </Button>
            </div>
          )}
        </div>
        
        <div className="p-6 border-t border-white/5 bg-white/5 flex items-center justify-center space-x-2 text-white/20">
          <i className="fas fa-shield-halved text-xs"></i>
          <span className="text-[10px] font-black uppercase tracking-widest">Secure Institutional Investment</span>
        </div>
      </div>
    </div>
  );
};
