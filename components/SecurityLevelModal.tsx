
import React from 'react';
import { Modal } from './Modal';
import { Button } from './Button';

interface SecurityLevelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade?: () => void;
}

export const SecurityLevelModal: React.FC<SecurityLevelModalProps> = ({ isOpen, onClose, onUpgrade }) => {
  const securityFeatures = [
    {
      title: 'AES-256 Encryption',
      status: 'Active',
      icon: 'fa-shield-halved',
      desc: 'Military-grade end-to-end encryption for all transaction data.',
      color: 'text-[#D4AF37]'
    },
    {
      title: '2FA Protocol',
      status: 'Verified',
      icon: 'fa-key',
      desc: 'Multi-factor authentication required for all capital liquidations.',
      color: 'text-[#3d8c40]'
    },
    {
      title: 'AML Compliance',
      status: 'Certified',
      icon: 'fa-user-check',
      desc: 'Anti-Money Laundering monitoring for institutional accounts.',
      color: 'text-blue-500'
    },
    {
      title: 'Cold Storage Vaults',
      status: 'Secure',
      icon: 'fa-vault',
      desc: '98% of digital gold assets are stored in offline air-gapped systems.',
      color: 'text-purple-500'
    }
  ];

  const handleUpgradeClick = () => {
    onClose();
    if (onUpgrade) onUpgrade();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Security Protocol">
      <div className="space-y-8 py-2">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="relative">
            <div className="w-24 h-24 bg-[#D4AF37]/10 rounded-full flex items-center justify-center border-4 border-[#D4AF37]/20">
              <i className="fas fa-fingerprint text-4xl text-[#D4AF37] animate-pulse"></i>
            </div>
            <div className="absolute -bottom-2 -right-2 bg-[#3d8c40] text-white text-[8px] font-black px-2 py-1 rounded-full uppercase tracking-widest shadow-lg">
              Level 3 Active
            </div>
          </div>
          <div>
            <h4 className="text-white font-black text-xl uppercase tracking-tight">Institutional Shield</h4>
            <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Status: Maximum Protection</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {securityFeatures.map((feature, idx) => (
            <div key={idx} className="bg-white/5 p-4 rounded-2xl border border-white/5 flex items-start space-x-4 group hover:bg-white/10 transition-all">
              <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${feature.color} text-xl shadow-inner border border-white/5 group-hover:scale-110 transition-transform`}>
                <i className={`fas ${feature.icon}`}></i>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-white font-black text-[11px] uppercase tracking-tight">{feature.title}</span>
                  <span className={`${feature.color} text-[8px] font-black uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded-full`}>{feature.status}</span>
                </div>
                <p className="text-white/40 text-[10px] leading-relaxed font-medium">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#D4AF37]/5 p-5 rounded-2xl border border-[#D4AF37]/20">
          <div className="flex items-center space-x-3 text-[#D4AF37] mb-3">
            <i className="fas fa-circle-exclamation text-xs"></i>
            <span className="text-[10px] font-black uppercase tracking-widest">Audit Notice</span>
          </div>
          <p className="text-white/60 text-[11px] leading-relaxed">
            Your security level is determined by account activity and identity verification. Institutional accounts (Level 5) receive priority withdrawal processing.
          </p>
        </div>

        <Button onClick={handleUpgradeClick} className="!py-3.5">
          UPGRADE SECURITY LEVEL
        </Button>
      </div>
    </Modal>
  );
};
