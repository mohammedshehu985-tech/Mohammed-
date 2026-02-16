
import React, { useState, useEffect } from 'react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContactManager?: () => void;
}

const ADVISOR_PHOTOS = [
  "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
];

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose, onContactManager }) => {
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % ADVISOR_PHOTOS.length);
    }, 60000); // Change every minute
    return () => clearInterval(interval);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300" onClick={onClose}></div>
      
      <div className="relative bg-[#0a0a0a] w-full max-w-lg rounded-t-[3rem] sm:rounded-[3rem] shadow-[0_32px_128px_rgba(0,0,0,1)] overflow-hidden flex flex-col transform transition-all animate-in slide-in-from-bottom duration-500 border border-white/10 border-t-4 border-t-[#D4AF37]">
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#D4AF37] rounded-xl flex items-center justify-center text-white text-xl shadow-lg">
              <i className="fas fa-comments"></i>
            </div>
            <div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight">Concierge Chat</h3>
              <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-widest">Messaging Only • 24/7</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-white/40 hover:text-white transition-all">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="p-8 space-y-8 overflow-y-auto max-h-[70vh]">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#D4AF37] shadow-xl">
              <img src={ADVISOR_PHOTOS[photoIndex]} alt="Support Agent" className="w-full h-full object-cover transition-opacity duration-1000" />
            </div>
            <p className="text-white/60 text-sm font-medium leading-relaxed">
              Our <span className="text-white font-black">Concierge Team</span> is available for <span className="text-[#D4AF37] font-black">messaging support</span>. We do not accept voice or video calls.
            </p>
          </div>

          <div className="space-y-4">
            {onContactManager && (
              <button 
                onClick={onContactManager}
                className="w-full flex items-center p-5 rounded-3xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 hover:bg-[#D4AF37]/20 transition-all group shadow-md"
              >
                <div className="w-14 h-14 bg-[#D4AF37] rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shadow-[#D4AF37]/20">
                  <i className="fas fa-message"></i>
                </div>
                <div className="ml-5 flex-1 text-left">
                  <h4 className="text-white font-black text-base uppercase tracking-tight">Chat with Advisor</h4>
                  <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-widest">Direct Text Assistance</p>
                </div>
                <i className="fas fa-chevron-right text-white/20 group-hover:text-white/60 transition-colors"></i>
              </button>
            )}

            <a 
              href="https://wa.me/233550477172" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center p-5 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group shadow-md"
            >
              <div className="w-14 h-14 bg-[#25D366] rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shadow-[#25D366]/20">
                <i className="fab fa-whatsapp"></i>
              </div>
              <div className="ml-5 flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-white font-black text-base uppercase tracking-tight">WhatsApp Chat</h4>
                  <span className="bg-[#25D366]/10 text-[#25D366] text-[7px] font-black px-1.5 py-0.5 rounded border border-[#25D366]/20 uppercase tracking-widest">Message Only</span>
                </div>
                <p className="text-white/40 text-[10px] font-black uppercase tracking-widest">Text only channel</p>
              </div>
              <i className="fas fa-chevron-right text-white/10 group-hover:text-white/40 transition-colors"></i>
            </a>

            <a 
              href="https://t.me/goldoptionglobal" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center p-5 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group shadow-md"
            >
              <div className="w-14 h-14 bg-[#0088cc] rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shadow-[#0088cc]/20">
                <i className="fab fa-telegram"></i>
              </div>
              <div className="ml-5 flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-white font-black text-base uppercase tracking-tight">Telegram Desk</h4>
                  <span className="bg-[#0088cc]/10 text-[#0088cc] text-[7px] font-black px-1.5 py-0.5 rounded border border-[#0088cc]/20 uppercase tracking-widest">Message Only</span>
                </div>
                <p className="text-white/40 text-[10px] font-black uppercase tracking-widest">Secure Text Updates</p>
              </div>
              <i className="fas fa-chevron-right text-white/10 group-hover:text-white/40 transition-colors"></i>
            </a>
          </div>

          <div className="bg-red-500/5 p-4 rounded-2xl border border-red-500/10 flex items-start space-x-3">
            <i className="fas fa-phone-slash text-red-500/50 mt-0.5 text-xs"></i>
            <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest leading-relaxed">
              Security Protocol: For your protection, our agents only communicate via text. Do not share sensitive codes in voice calls.
            </p>
          </div>
        </div>

        <div className="p-6 border-t border-white/5 bg-white/5 flex items-center justify-center space-x-2 text-white/20">
          <i className="fas fa-shield-halved text-xs"></i>
          <span className="text-[9px] font-black uppercase tracking-[0.2em]">Secured Text-Only Session Active</span>
        </div>
      </div>
    </div>
  );
};
