
import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { Button } from './Button';

interface ManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ADVISOR_PHOTOS = [
  "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop"
];

export const ManagerModal: React.FC<ManagerModalProps> = ({ isOpen, onClose }) => {
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % ADVISOR_PHOTOS.length);
    }, 60000); // Change every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Institutional Advisor">
      <div className="space-y-8 py-2">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="relative">
            <div className="w-32 h-32 bg-white/5 rounded-[2.5rem] overflow-hidden border-2 border-[#D4AF37] shadow-[0_20px_50px_rgba(212,175,55,0.3)]">
              <img 
                src={ADVISOR_PHOTOS[photoIndex]} 
                alt="Institutional Advisor" 
                className="w-full h-full object-cover transition-opacity duration-1000"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#3d8c40] border-4 border-[#0a0a0a] rounded-full flex items-center justify-center shadow-lg">
              <i className="fas fa-check text-[10px] text-white"></i>
            </div>
          </div>
          <div>
            <h4 className="text-white font-black text-2xl uppercase tracking-tight">Lead Advisor</h4>
            <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.4em] mt-1">Senior Portfolio Advisor</p>
          </div>
        </div>

        <div className="bg-white/5 p-6 rounded-3xl border border-white/5 space-y-4">
          <p className="text-white/60 text-xs leading-relaxed text-center italic">
            "Welcome to Gold Option. Our advisors provide <span className="text-white font-bold">messaging-only support</span> to ensure detailed and secure portfolio management."
          </p>
          
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bg-black/40 p-3 rounded-2xl border border-white/5 text-center">
              <span className="block text-[#D4AF37] text-[14px] font-black">MESSAGING</span>
              <span className="text-white/20 text-[8px] font-black uppercase tracking-widest">Only Protocol</span>
            </div>
            <div className="bg-black/40 p-3 rounded-2xl border border-white/5 text-center">
              <span className="block text-white text-[14px] font-black">5+ Years</span>
              <span className="text-white/20 text-[8px] font-black uppercase tracking-widest">Asset Expertise</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between ml-2">
            <h5 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Chat Channels</h5>
            <span className="text-[8px] font-black text-red-500/40 uppercase tracking-widest">No Voice Calls</span>
          </div>
          
          <a 
            href="https://wa.me/233550477172" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center p-5 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-[#25D366]/10 hover:border-[#25D366]/30 transition-all group"
          >
            <div className="w-12 h-12 bg-[#25D366]/20 rounded-xl flex items-center justify-center text-[#25D366] text-xl group-hover:scale-110 transition-transform">
              <i className="fab fa-whatsapp"></i>
            </div>
            <div className="ml-5 flex-1">
              <p className="text-white font-black text-sm uppercase tracking-tight">WhatsApp (Text Only)</p>
              <p className="text-white/40 text-[9px] font-bold uppercase tracking-widest">Typical reply: <span className="text-[#3d8c40]">Instant</span></p>
            </div>
          </a>

          <a 
            href="https://t.me/goldoptionglobal" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center p-5 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-[#0088cc]/10 hover:border-[#0088cc]/30 transition-all group"
          >
            <div className="w-12 h-12 bg-[#0088cc]/20 rounded-xl flex items-center justify-center text-[#0088cc] text-xl group-hover:scale-110 transition-transform">
              <i className="fab fa-telegram"></i>
            </div>
            <div className="ml-5 flex-1">
              <p className="text-white font-black text-sm uppercase tracking-tight">Telegram Chat</p>
              <p className="text-white/40 text-[9px] font-bold uppercase tracking-widest">Secure Texting</p>
            </div>
          </a>
        </div>

        <Button onClick={onClose} className="!py-4">
          ACKNOWLEDGE ADVISOR
        </Button>
      </div>
    </Modal>
  );
};
