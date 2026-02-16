
import React, { useState } from 'react';
import { Button } from './Button';
import { Input } from './Input';

interface RechargeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (amount: number) => void;
  onContactSupport?: () => void;
}

type RechargeStep = 'input' | 'checkout' | 'pin' | 'insufficient_funds' | 'backfill' | 'success';

export const RechargeModal: React.FC<RechargeModalProps> = ({ isOpen, onClose, onSuccess, onContactSupport }) => {
  const [step, setStep] = useState<RechargeStep>('input');
  const [amount, setAmount] = useState('');
  const [txnId, setTxnId] = useState('');
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('MTN');
  const [mobileNumber, setMobileNumber] = useState('');
  const [fullName, setFullName] = useState('');
  const [momoPin, setMomoPin] = useState('');

  if (!isOpen) return null;

  const quickAmounts = ['30', '50', '100', '200', '500', '1000'];

  const providers = [
    { id: 'MTN', name: 'MTN Mobile Money', icon: 'https://cdn.paystack.com/assets/img/payments/momo.svg' },
    { id: 'VODAFONE', name: 'Vodafone Cash', icon: 'https://upload.wikimedia.org/wikipedia/commons/a/af/Vodafone_Logo.png' },
    { id: 'AIRTELTIGO', name: 'AirtelTigo Money', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxH6fR6S6C7vQv7zR_Uj8_k1Y_jXj8_8U_Ww&s' }
  ];

  const selectedProvider = providers.find(p => p.id === paymentMethod);

  const handleStartCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) < 30) {
      alert('Minimum deposit amount is GHS 30.00');
      return;
    }
    setStep('checkout');
  };

  const handlePaystackPay = () => {
    if (!mobileNumber || !fullName) {
      alert('Please fill in your mobile number and full name.');
      return;
    }
    setLoading(true);
    // Simulate payment gateway processing
    setTimeout(() => {
      setLoading(false);
      setStep('pin');
    }, 1200);
  };

  const handleConfirmPin = () => {
    if (momoPin.length < 4) {
      alert('Please enter your 4-digit PIN.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // SIMULATION: Using PIN '0000' triggers Insufficient Funds error
      if (momoPin === '0000') {
        setStep('insufficient_funds');
      } else {
        setStep('backfill');
      }
    }, 1500);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (txnId.length < 10) {
      alert('Please enter a valid Transaction ID.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onSuccess) {
        onSuccess(parseFloat(amount));
      }
      setStep('success');
    }, 2000);
  };

  const resetAndClose = () => {
    setStep('input');
    setAmount('');
    setTxnId('');
    setMobileNumber('');
    setFullName('');
    setMomoPin('');
    onClose();
  };

  // SUCCESS SCREEN
  if (step === 'success') {
    return (
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md animate-in fade-in duration-500"></div>
        <div className="relative bg-[#0a0a0a] w-full max-sm rounded-[2.5rem] border border-white/10 p-8 text-center space-y-8 animate-in zoom-in-95 duration-500">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-[#09a650]/20 rounded-full flex items-center justify-center text-[#09a650] text-3xl shadow-lg">
              <i className="fas fa-check"></i>
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-white text-xl font-black uppercase">Deposit Complete</h3>
            <p className="text-white/60 text-xs">GHS {parseFloat(amount).toFixed(2)} has been added to your wallet.</p>
          </div>
          <Button onClick={resetAndClose} className="!bg-[#09a650] !from-[#09a650] !to-[#09a650]">
            BACK TO WALLET
          </Button>
        </div>
      </div>
    );
  }

  // INSUFFICIENT FUNDS PROMPT
  if (step === 'insufficient_funds') {
    return (
      <div className="fixed inset-0 z-[160] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-md animate-in fade-in duration-300"></div>
        <div className="relative bg-white w-full max-w-[340px] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300 border border-red-100">
          <div className="bg-red-50 px-6 py-5 flex flex-col items-center text-center space-y-4">
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center text-red-500 text-2xl shadow-inner">
              <i className="fas fa-exclamation-triangle"></i>
            </div>
            <div>
              <h4 className="text-red-900 font-black text-lg uppercase tracking-tight">Transaction Failed</h4>
              <p className="text-red-700/60 text-[10px] font-bold uppercase tracking-widest mt-1">Status: Insufficient Balance</p>
            </div>
          </div>
          
          <div className="p-8 space-y-6 text-center">
            <p className="text-gray-600 text-sm leading-relaxed font-medium">
              You do not have enough funds in your <span className="text-gray-900 font-bold">{paymentMethod} Wallet</span> to complete the payment of <span className="text-red-600 font-bold">GHS {parseFloat(amount).toFixed(2)}</span>.
            </p>
            
            <div className="space-y-3 pt-2">
              <button 
                onClick={() => { setMomoPin(''); setStep('pin'); }}
                className="w-full py-4 bg-gray-900 text-white font-bold text-xs uppercase rounded-xl shadow-lg transition-all active:scale-95"
              >
                Try Different PIN
              </button>
              <button 
                onClick={() => setStep('input')}
                className="w-full py-4 border-2 border-gray-100 text-gray-500 font-bold text-xs uppercase rounded-xl hover:bg-gray-50 transition-all"
              >
                Change Amount
              </button>
            </div>
          </div>

          <div className="bg-gray-50 p-4 border-t border-gray-100 flex items-center justify-center space-x-2 text-[9px] text-gray-400 font-bold uppercase tracking-widest">
            <i className="fas fa-info-circle"></i>
            <span>Please top up your mobile wallet and try again</span>
          </div>
        </div>
      </div>
    );
  }

  // PIN ENTRY PROMPT (SIM TOOLKIT STYLE)
  if (step === 'pin') {
    return (
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] animate-in fade-in duration-300"></div>
        <div className="relative bg-white w-full max-w-[340px] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
          <div className="bg-[#f0f0f0] px-6 py-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${paymentMethod === 'MTN' ? 'bg-[#FFCC00]' : paymentMethod === 'VODAFONE' ? 'bg-[#E60000]' : 'bg-[#003B71]'}`}>
                <i className="fas fa-sim-card text-white text-sm"></i>
              </div>
              <h4 className="text-gray-800 font-bold text-sm uppercase tracking-tight">{paymentMethod} Merchant Pay</h4>
            </div>
          </div>
          
          <div className="p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-gray-600 text-[13px] leading-relaxed font-medium">
                Authorize payment of <span className="text-gray-900 font-bold">GHS {parseFloat(amount).toFixed(2)}</span> to <span className="text-gray-900 font-bold">GOLD OPTION</span>?
              </p>
              <p className="text-gray-400 text-[11px] font-medium uppercase tracking-wider">Enter your 4-digit PIN:</p>
            </div>

            <div className="relative group">
               <input 
                  type="password"
                  maxLength={4}
                  autoFocus
                  placeholder="••••"
                  value={momoPin}
                  onChange={(e) => setMomoPin(e.target.value.replace(/\D/g, ''))}
                  className="w-full text-center text-3xl tracking-[1.5em] py-4 border-2 border-gray-100 rounded-xl bg-gray-50 focus:border-[#09a650] focus:ring-4 focus:ring-[#09a650]/5 outline-none transition-all placeholder:text-gray-200 text-gray-900 font-bold"
               />
               <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-gray-100 rounded-full group-focus-within:bg-[#09a650]/20"></div>
            </div>

            <div className="flex space-x-3 pt-2">
               <button 
                  onClick={() => setStep('checkout')}
                  className="flex-1 py-4 text-gray-500 font-bold text-sm uppercase hover:bg-gray-50 rounded-xl transition-colors"
               >
                 Cancel
               </button>
               <button 
                  onClick={handleConfirmPin}
                  disabled={loading || momoPin.length < 4}
                  className="flex-1 py-4 bg-[#09a650] text-white font-bold text-sm uppercase rounded-xl shadow-lg shadow-green-100 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale"
               >
                 {loading ? 'Validating...' : 'Confirm'}
               </button>
            </div>
            <p className="text-[10px] text-gray-400 text-center font-medium italic">Hint: PIN '0000' simulates insufficient funds</p>
          </div>

          <div className="bg-gray-50 p-4 border-t border-gray-100 flex items-center justify-center space-x-2 text-[9px] text-gray-400 font-bold uppercase tracking-widest">
            <i className="fas fa-shield-halved text-[#09a650]"></i>
            <span>Secured by Mobile Wallet Protocol</span>
          </div>
        </div>
      </div>
    );
  }

  // BACKFILL SCREEN
  if (step === 'backfill') {
    return (
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={resetAndClose}></div>
        <div className="relative bg-[#0a0a0a] w-full max-w-md rounded-[2.5rem] border border-white/10 p-8 space-y-8 animate-in slide-in-from-bottom-10 duration-500">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="text-white font-black uppercase text-lg">Verify Transaction</h3>
            <button onClick={resetAndClose} className="text-white/40"><i className="fas fa-times"></i></button>
          </div>
          <div className="bg-[#D4AF37]/5 p-5 rounded-2xl border border-[#D4AF37]/20 text-center">
            <p className="text-white/60 text-xs leading-relaxed">
              Payment Authorized! Check your SMS for the <span className="text-[#D4AF37] font-bold">Transaction ID</span>. Enter it below to finalize your deposit of GHS {amount}.
            </p>
          </div>
          <form onSubmit={handleFinalSubmit} className="space-y-6">
            <Input 
              label="Transaction ID"
              type="text"
              icon="fas fa-hashtag"
              placeholder="Ex: 27384950612"
              value={txnId}
              onChange={(e) => setTxnId(e.target.value)}
              required
            />
            <Button type="submit" isLoading={loading} className="!bg-[#09a650] !from-[#09a650] !to-[#09a650]">
              SUBMIT FOR VERIFICATION
            </Button>
          </form>
        </div>
      </div>
    );
  }

  // CHECKOUT SCREEN (Paystack Style)
  if (step === 'checkout') {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={resetAndClose}></div>
        
        {/* Paystack-style Container */}
        <div className="relative bg-white w-full max-w-[460px] rounded-xl shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom duration-500 font-sans">
          
          {/* Header */}
          <div className="px-6 py-4 flex justify-between items-center border-b border-gray-100">
            <div className="flex items-center space-x-2">
               <div className="flex items-center space-x-0.5">
                  <div className="w-5 h-5 bg-[#011b33] rounded-sm flex items-center justify-center">
                    <i className="fas fa-bars text-[10px] text-[#42b8e3]"></i>
                  </div>
                  <span className="text-[#011b33] font-black text-xl tracking-tighter">paystack</span>
               </div>
            </div>
            <div className="flex items-center space-x-1.5 text-gray-500 text-[11px] font-medium">
              <i className="fas fa-lock text-[10px]"></i>
              <span>Secure Payment</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto max-h-[70vh]">
            {/* Amount Section */}
            <div className="py-8 text-center border-b border-gray-50">
              <h2 className="text-[28px] font-medium text-gray-800 tracking-tight">Pay GHS {parseFloat(amount).toFixed(2)}</h2>
              <p className="text-[#09a650] font-medium text-lg mt-1">GHS {parseFloat(amount).toFixed(2)}</p>
            </div>

            {/* Tabs */}
            <div className="flex items-center justify-between border-b border-gray-100 px-4">
              {['Card', 'Mobile Money', 'Bank', 'Apple Pay'].map((tab) => (
                <button 
                  key={tab}
                  className={`flex-1 py-4 text-[13px] font-medium transition-all relative ${tab === 'Mobile Money' ? 'text-[#011b33]' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  {tab}
                  {tab === 'Mobile Money' && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#011b33] rounded-t-sm"></div>
                  )}
                </button>
              ))}
            </div>

            <div className="p-6 space-y-8">
              {/* Summary Card - Real-time Preview */}
              <div className="bg-gray-50 rounded-2xl p-5 border border-dashed border-gray-200 space-y-4">
                <div className="flex justify-between items-center">
                   <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Transaction Summary</h4>
                   <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-gray-200 text-gray-500">Preview</span>
                </div>
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Method</span>
                    <span className="text-[#011b33] font-bold flex items-center">
                      <img src={selectedProvider?.icon} className="w-4 h-4 mr-2 object-contain" alt="" />
                      {selectedProvider?.name}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Phone Number</span>
                    <span className={`font-bold ${mobileNumber ? 'text-gray-900' : 'text-gray-300 italic'}`}>
                      {mobileNumber || 'Enter number...'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Full Name</span>
                    <span className={`font-bold ${fullName ? 'text-gray-900' : 'text-gray-300 italic'}`}>
                      {fullName || 'Enter name...'}
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-gray-500 font-bold">Total Amount</span>
                    <span className="text-[#09a650] font-black">GHS {parseFloat(amount).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Providers */}
              <div className="space-y-4">
                {providers.map((provider) => (
                  <label key={provider.id} className="flex items-center justify-between cursor-pointer group">
                    <div className="flex items-center space-x-4">
                      <input 
                        type="radio" 
                        name="momo_provider" 
                        checked={paymentMethod === provider.id}
                        onChange={() => setPaymentMethod(provider.id)}
                        className="w-5 h-5 text-[#011b33] border-gray-300 focus:ring-0"
                      />
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden border border-gray-100 bg-white">
                        <img src={provider.icon} className="w-8 h-8 object-contain" alt={provider.name} />
                      </div>
                      <span className="text-gray-800 font-medium text-[15px]">{provider.name}</span>
                    </div>
                  </label>
                ))}
              </div>

              {/* Form */}
              <div className="bg-gray-50/50 rounded-xl p-5 border border-gray-100 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-500 font-medium ml-0.5">Mobile Number</label>
                  <input 
                    type="tel"
                    placeholder="+233 55 123 4567"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-lg py-3.5 px-4 text-sm text-gray-900 font-semibold outline-none focus:border-[#011b33] focus:ring-2 focus:ring-[#011b33]/5 transition-all placeholder:text-gray-300"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-500 font-medium ml-0.5">Full Name</label>
                  <input 
                    type="text"
                    placeholder="John Mensah"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-lg py-3.5 px-4 text-sm text-gray-900 font-semibold outline-none focus:border-[#011b33] focus:ring-2 focus:ring-[#011b33]/5 transition-all placeholder:text-gray-300"
                  />
                </div>
              </div>

              {/* Pay Button */}
              <button 
                onClick={handlePaystackPay}
                disabled={loading}
                className="w-full bg-[#09a650] hover:bg-[#089447] text-white py-4.5 rounded-lg font-bold text-[15px] shadow-lg shadow-green-100 transition-all active:scale-[0.98] flex items-center justify-center"
              >
                {loading ? (
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : `Pay GHS ${parseFloat(amount).toFixed(2)}`}
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-6 border-t border-gray-100 bg-gray-50/30 flex items-center justify-between text-[11px] text-gray-400 font-medium">
            <button 
              onClick={onContactSupport}
              className="hover:text-gray-600 transition-colors"
            >
              Need help? <span className="text-gray-600 font-bold">Contact Us</span>
            </button>
            <div className="flex items-center space-x-2">
              <button className="hover:text-gray-600">privacy</button>
              <span>•</span>
              <button className="hover:text-gray-600">terms</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // INITIAL INPUT SCREEN
  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300" onClick={onClose}></div>
      <div className="relative bg-[#0a0a0a] w-full max-lg h-[90vh] sm:h-auto sm:max-h-[85vh] rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl flex flex-col transform transition-all animate-in slide-in-from-bottom duration-500 border border-white/10 border-t-4 border-t-[#D4AF37]">
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#D4AF37] rounded-xl flex items-center justify-center text-white text-xl shadow-lg">
              <i className="fas fa-credit-card"></i>
            </div>
            <div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight">Recharge Account</h3>
              <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-widest">Secure Gateway</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-white/40"><i className="fas fa-times"></i></button>
        </div>
        
        <div className="p-8 space-y-8 overflow-y-auto">
          <form onSubmit={handleStartCheckout} className="space-y-8">
            <div className="space-y-4">
              <Input 
                label="Recharge Amount (GHS)"
                type="number"
                icon="fas fa-money-bill-wave"
                placeholder="200.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="30"
              />
              <div className="grid grid-cols-3 gap-3">
                {quickAmounts.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setAmount(amt)}
                    className={`py-3 rounded-xl text-xs font-black transition-all border ${amount === amt ? 'bg-[#D4AF37] text-white border-[#D4AF37]' : 'bg-white/5 text-white/40 border-white/5'}`}
                  >
                    {amt}
                  </button>
                ))}
              </div>
            </div>
            <Button type="submit">PROCEED TO RECHARGE</Button>
          </form>
        </div>
      </div>
    </div>
  );
};
