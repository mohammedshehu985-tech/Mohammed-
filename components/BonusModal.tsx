
import React, { useState } from 'react';
import { Button } from './Button';

interface BonusModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClaimDaily: (amount: number) => void;
  checkInCount: number;
  setCheckInCount: (count: number) => void;
}

export const BonusModal: React.FC<BonusModalProps> = ({ 
  isOpen, 
  onClose, 
  onClaimDaily, 
  checkInCount, 
  setCheckInCount 
}) => {
  const [loading, setLoading] = useState(false);
  const [sessionClaimed, setSessionClaimed] = useState(false);

  if (!isOpen) return null;

  const handleClaim = () => {
    if (checkInCount >= 10 || sessionClaimed) return;
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSessionClaimed(true);
      const nextCount = checkInCount + 1;
      setCheckInCount(nextCount);
      onClaimDaily(1.00); 
    }, 1000);
  };

  const days = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300" onClick={onClose}></div>
      
      <div className="relative bg-[#0a0a0a] w-full max-w-lg rounded-t-[3rem] sm:rounded-[3rem] shadow-[0_32px_128px_rgba(0,0,0,1)] overflow-hidden flex flex-col transform transition-all animate-in slide-in-from-bottom duration-500 border border-white/10 border-t-4 border-t-[#D4AF37]">
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#D4AF37] rounded-xl flex items-center justify-center text-white text-xl shadow-lg">
              <i className="fas fa-gem"></i>
            </div>
            <div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight">10-Day Gold Streak</h3>
              <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-widest">Dividend Rewards</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-white/40 hover:text-white transition-all">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto max-h-[75vh]">
          {/* 10-Day Progress Header */}
          <div className="text-center space-y-2 mb-2">
            <div className="inline-block px-4 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-full">
              <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-widest">
                Progress: Day {checkInCount} of 10
              </span>
            </div>
            <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest">Complete the 10-day cycle for maximum yield</p>
          </div>

          {/* 10-Day Grid */}
          <div className="grid grid-cols-5 gap-3">
            {days.map((day) => {
              const isClaimed = day <= checkInCount;
              const isCurrent = day === checkInCount + 1 && !sessionClaimed;
              const isLocked = day > checkInCount + (sessionClaimed ? 0 : 1);

              return (
                <div 
                  key={day}
                  className={`
                    relative aspect-square rounded-2xl flex flex-col items-center justify-center border transition-all duration-500
                    ${isClaimed ? 'bg-[#D4AF37] border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.4)]' : ''}
                    ${isCurrent ? 'bg-white/5 border-[#D4AF37] animate-pulse' : ''}
                    ${isLocked ? 'bg-white/5 border-white/5 opacity-40' : ''}
                  `}
                >
                  <span className={`text-[8px] font-black uppercase tracking-widest mb-1 ${isClaimed ? 'text-white' : 'text-white/40'}`}>Day {day}</span>
                  <i className={`fas ${isClaimed ? 'fa-check-circle' : 'fa-coins'} ${isClaimed ? 'text-white' : 'text-[#D4AF37]'} text-lg`}></i>
                  {isCurrent && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-100">
                      <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-ping"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Action Area */}
          <div className="bg-white/5 rounded-3xl border border-white/5 p-6 space-y-6 relative overflow-hidden group">
            <div className="flex items-center justify-between bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-white/5">
              <div className="flex flex-col">
                <span className="text-white/40 text-[8px] font-black uppercase tracking-widest">Daily Maintenance Reward</span>
                <span className="text-[#D4AF37] font-black text-2xl">GHS 1.00</span>
              </div>
              <Button 
                onClick={handleClaim} 
                disabled={sessionClaimed || checkInCount >= 10} 
                className={`!py-3 !px-6 !w-auto !text-[10px] ${sessionClaimed || checkInCount >= 10 ? 'opacity-50 !grayscale' : ''}`}
                isLoading={loading}
              >
                {checkInCount >= 10 ? 'CYCLE COMPLETE' : sessionClaimed ? 'CLAIMED TODAY' : 'CHECK IN NOW'}
              </Button>
            </div>

            {/* Referral Short Info */}
            <div className="pt-2 border-t border-white/5">
               <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-white font-black text-[10px] uppercase tracking-tight">Institutional Referral</span>
                    <span className="text-white/20 text-[8px] uppercase font-bold tracking-widest">Earn 10% on every invited deposit</span>
                  </div>
                  <div className="bg-[#D4AF37]/10 px-3 py-1 rounded-full border border-[#D4AF37]/20">
                    <span className="text-[#D4AF37] text-[8px] font-black uppercase tracking-widest">VIP Program</span>
                  </div>
               </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-white/5 bg-white/5 flex items-center justify-center space-x-2 text-white/20">
          <i className="fas fa-shield-halved text-xs"></i>
          <span className="text-[9px] font-black uppercase tracking-[0.2em]">Institutional Reward Security</span>
        </div>
      </div>
    </div>
  );
};
