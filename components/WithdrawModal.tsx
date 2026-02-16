
import React, { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  balance: number;
}

type WithdrawStep = 'input' | 'success';

export const WithdrawModal: React.FC<WithdrawModalProps> = ({ isOpen, onClose, balance }) => {
  const [step, setStep] = useState<WithdrawStep>('input');
  const [amount, setAmount] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('MTN');

  if (!isOpen) return null;

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const withdrawAmount = parseFloat(amount);
    
    if (withdrawAmount > balance) {
      alert('Insufficient balance for this withdrawal.');
      return;
    }

    if (withdrawAmount < 30) {
      alert('Minimum withdrawal amount is GHS 30.00');
      return;
    }

    setLoading(true);
    // Simulate security verification and processing
    setTimeout(() => {
      setLoading(false);
      setStep('success');
    }, 2500);
  };

  const resetAndClose = () => {
    setStep('input');
    setAmount('');
    setPhone('');
    onClose();
  };

  if (step === 'success') {
    return (
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md transition-all animate-in fade-in duration-500"></div>
        <div className="relative bg-[#0a0a0a] w-full max-w-sm rounded-[2.5rem] shadow-[0_32px_128px_rgba(0,0,0,1)] overflow-hidden flex flex-col transform transition-all animate-in zoom-in-95 duration-500 border border-white/10 p-8 text-center space-y-8">
          <div className="flex justify-center">
            <div className="w-24 h-24 bg-[#D4AF37]/10 rounded-full flex items-center justify-center relative">
              <div className="absolute inset-0 bg-[#D4AF37]/5 rounded-full animate-ping"></div>
              <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center text-white text-3xl shadow-[0_0_30px_rgba(212,175,55,0.4)]">
                <i className="fas fa-hourglass-half"></i>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-white text-2xl font-black uppercase tracking-tight">Withdrawal Initiated</h3>
            <div className="inline-flex items-center px-4 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-full">
              <span className="w-2 h-2 bg-[#D4AF37] rounded-full mr-2 animate-pulse"></span>
              <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-widest">Awaiting Verification</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-white/60 text-xs leading-relaxed font-medium">
              Your request for <span className="text-white font-bold">GHS {parseFloat(amount).toFixed(2)}</span> is being reviewed.
            </p>
            <p className="text-white/40 text-[10px] uppercase font-black">Destination: {phone} ({paymentMethod})</p>
          </div>

          <p className="text-white/60 text-[11px] leading-relaxed italic bg-white/5 p-4 rounded-xl border border-white/5">
            "Funds are typically disbursed to your mobile wallet within <span className="text-[#D4AF37] font-bold">1 to 24 business hours</span> after the audit is complete."
          </p>

          <div className="pt-4">
            <Button onClick={resetAndClose} className="!from-[#D4AF37] !to-[#996515]">
              BACK TO DASHBOARD
            </Button>
          </div>

          <p className="text-white/20 text-[9px] font-black uppercase tracking-[0.2em]">
            Reference: WTH-{Math.random().toString(36).substring(7).toUpperCase()}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300"
        onClick={onClose}
      ></div>
      
      {/* Modal Container */}
      <div className="relative bg-[#0a0a0a] w-full max-w-lg h-[90vh] sm:h-auto sm:max-h-[85vh] rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-[0_32px_128px_rgba(0,0,0,1)] overflow-hidden flex flex-col transform transition-all animate-in slide-in-from-bottom duration-500 border border-white/10 border-t-4 border-t-[#D4AF37]">
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#D4AF37] rounded-xl flex items-center justify-center text-white text-xl font-black shadow-lg">
              <i className="fas fa-wallet"></i>
            </div>
            <div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight">Withdraw Funds</h3>
              <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-widest">Asset Liquidation</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="p-8 overflow-y-auto space-y-8">
          {/* Balance Preview */}
          <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex flex-col items-center justify-center space-y-2 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#D4AF37] via-white to-[#D4AF37] opacity-20"></div>
            <span className="text-[10px] text-white/40 font-black uppercase tracking-[0.3em]">Available for Withdrawal</span>
            <span className="text-3xl font-black text-white tabular-nums">GHS {balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>

          {/* Instructions Section */}
          <div className="bg-[#D4AF37]/5 rounded-2xl border border-[#D4AF37]/20 p-5 space-y-4">
            <div className="flex items-center space-x-2 text-[#D4AF37]">
              <i className="fas fa-circle-info text-xs"></i>
              <span className="text-[10px] font-black uppercase tracking-widest">Withdrawal Guidelines</span>
            </div>
            <ul className="space-y-3">
              {[
                { icon: 'fa-coins', text: 'Minimum withdrawal amount is GHS 30.00' },
                { icon: 'fa-clock', text: 'Processing time: 1 to 24 business hours' },
                { icon: 'fa-percent', text: 'A 5% platform auditing fee applies to all withdrawals' },
                { icon: 'fa-calendar-check', text: 'Available daily from 9:00 AM to 5:00 PM' }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start space-x-3">
                  <i className={`fas ${item.icon} text-[#D4AF37]/60 mt-0.5 text-[10px]`}></i>
                  <span className="text-white/60 text-[11px] font-medium leading-tight">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleWithdraw} className="space-y-8">
            <div className="space-y-4">
              <Input 
                label="Withdraw Amount (GHS)"
                type="number"
                icon="fas fa-money-bill-transfer"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="30"
              />

              <Input 
                label="Recipient Phone Number"
                type="tel"
                icon="fas fa-mobile-screen-button"
                placeholder="0XX XXX XXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            {/* Payment Method Selection */}
            <div className="space-y-4">
              <label className="block text-[10px] font-black text-[#D4AF37]/70 ml-1 uppercase tracking-[0.2em]">
                Transfer Destination
              </label>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: 'MTN', name: 'MTN Mobile Money', color: 'bg-[#FFCC00]' },
                  { id: 'VODAFONE', name: 'Vodafone Cash', color: 'bg-[#E60000]' },
                  { id: 'AIRTELTIGO', name: 'AirtelTigo Money', color: 'bg-[#003B71]' }
                ].map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`
                      flex items-center p-4 rounded-2xl border transition-all
                      ${paymentMethod === method.id 
                        ? 'bg-white/10 border-[#D4AF37] shadow-lg' 
                        : 'bg-white/5 border-white/5 opacity-40'}
                    `}
                  >
                    <div className={`w-10 h-10 ${method.color} rounded-lg flex items-center justify-center mr-4 shadow-inner`}>
                      <i className="fas fa-money-bill text-white text-lg"></i>
                    </div>
                    <span className="text-white font-black text-sm uppercase tracking-tight flex-1 text-left">{method.name}</span>
                    {paymentMethod === method.id && (
                      <i className="fas fa-circle-check text-[#D4AF37] text-lg"></i>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-red-500/10 p-4 rounded-xl border border-red-500/20 flex items-start space-x-3">
               <i className="fas fa-triangle-exclamation text-red-500 mt-0.5 text-xs"></i>
               <p className="text-[10px] text-red-200/60 font-medium leading-relaxed">
                 Please ensure the recipient phone number is correct. Transfers to incorrect wallets cannot be reversed.
               </p>
            </div>

            <Button type="submit" isLoading={loading} className="!from-[#D4AF37] !to-[#B8860B]">
              INITIATE TRANSFER
            </Button>
          </form>
        </div>
        
        <div className="p-6 border-t border-white/5 bg-white/5 flex items-center justify-center space-x-2 text-white/20">
          <i className="fas fa-clock-rotate-left text-xs"></i>
          <span className="text-[10px] font-black uppercase tracking-widest">Audit timeframe: 1-24 Business Hours</span>
        </div>
      </div>
    </div>
  );
};
