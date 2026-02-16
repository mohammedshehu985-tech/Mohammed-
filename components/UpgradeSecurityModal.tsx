
import React, { useState } from 'react';
import { Modal } from './Modal';
import { Button } from './Button';

interface UpgradeSecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type UpgradeStep = 'intro' | 'auditing' | 'complete';

export const UpgradeSecurityModal: React.FC<UpgradeSecurityModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<UpgradeStep>('intro');
  const [progress, setProgress] = useState(0);

  const startAudit = () => {
    setStep('auditing');
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => setStep('complete'), 500);
      }
      setProgress(p);
    }, 400);
  };

  const handleClose = () => {
    setStep('intro');
    setProgress(0);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Institutional Upgrade">
      <div className="py-2">
        {step === 'intro' && (
          <div className="space-y-8">
            <div className="bg-[#D4AF37]/5 p-6 rounded-3xl border border-[#D4AF37]/20 text-center space-y-4">
              <div className="w-16 h-16 bg-white/5 rounded-2xl mx-auto flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/20">
                <i className="fas fa-arrow-up-right-dots text-2xl"></i>
              </div>
              <div>
                <h4 className="text-white font-black text-lg uppercase tracking-tight">Level 4 Verification</h4>
                <p className="text-white/40 text-[10px] font-black uppercase tracking-widest mt-1">Institutional Status</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-white/60 text-xs leading-relaxed">
                Upgrading to <span className="text-[#D4AF37] font-bold">Security Level 4</span> unlocks prioritized capital liquidation and higher daily withdrawal limits.
              </p>
              
              <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                <h5 className="text-white font-black text-[10px] uppercase tracking-widest mb-4">Requirements</h5>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <i className="fas fa-check-circle text-[#3d8c40] text-xs"></i>
                    <span className="text-white/60 text-[11px]">Valid Portfolio Asset (Active)</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <i className="fas fa-check-circle text-[#3d8c40] text-xs"></i>
                    <span className="text-white/60 text-[11px]">Device Fingerprint Verified</span>
                  </li>
                  <li className="flex items-center space-x-3 text-white/20">
                    <i className="fas fa-circle-dot text-xs"></i>
                    <span className="text-[11px]">System Standing Audit</span>
                  </li>
                </ul>
              </div>
            </div>

            <Button onClick={startAudit}>
              AUTHORIZE SYSTEM AUDIT
            </Button>
          </div>
        )}

        {step === 'auditing' && (
          <div className="py-12 flex flex-col items-center text-center space-y-8 animate-in fade-in duration-500">
            <div className="relative">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  className="text-white/5"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  strokeDasharray={364.4}
                  strokeDashoffset={364.4 - (364.4 * progress) / 100}
                  className="text-[#D4AF37] transition-all duration-300 ease-out"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-black text-white tabular-nums">{Math.round(progress)}%</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-white font-black text-lg uppercase tracking-tight animate-pulse">Running Audit...</h4>
              <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em]">Institutional Verification in Progress</p>
            </div>

            <div className="w-full bg-white/5 p-4 rounded-xl border border-white/5 text-left font-mono">
              <p className="text-[9px] text-[#3d8c40] mb-1 opacity-80">> Analyzing portfolio chains...</p>
              <p className="text-[9px] text-[#3d8c40] mb-1 opacity-80">> Verifying institutional standing...</p>
              <p className="text-[9px] text-[#D4AF37] animate-pulse">> {progress > 80 ? 'Finalizing handshake...' : 'Encrypting audit trail...'}</p>
            </div>
          </div>
        )}

        {step === 'complete' && (
          <div className="py-8 flex flex-col items-center text-center space-y-8 animate-in zoom-in-95 duration-500">
            <div className="w-24 h-24 bg-[#3d8c40]/20 rounded-full flex items-center justify-center border-4 border-[#3d8c40]/20 relative">
              <i className="fas fa-check-double text-4xl text-[#3d8c40]"></i>
              <div className="absolute inset-0 bg-[#3d8c40]/10 rounded-full animate-ping"></div>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-white font-black text-2xl uppercase tracking-tight">Audit Successful</h4>
              <p className="text-[#3d8c40] text-[10px] font-black uppercase tracking-[0.3em]">Security Level 4 Unlocked</p>
            </div>

            <p className="text-white/60 text-xs leading-relaxed max-w-[80%]">
              Your institutional status has been updated. All future liquidations will be processed through the <span className="text-white font-bold">Priority Execution Node</span>.
            </p>

            <Button onClick={handleClose}>
              BACK TO PROFILE
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
};
