
import React, { useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-in fade-in duration-300"
        onClick={onClose}
      ></div>
      
      {/* Modal Container */}
      <div className="relative bg-[#0a0a0a] w-full max-w-lg max-h-[85vh] rounded-[2rem] shadow-[0_32px_128px_rgba(0,0,0,1)] overflow-hidden flex flex-col transform transition-all animate-in fade-in zoom-in slide-in-from-bottom-4 duration-500 border border-white/10">
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-[#D4AF37] rounded-lg flex items-center justify-center text-white text-sm font-black shadow-sm">G</div>
            <h3 className="text-lg font-black text-white uppercase tracking-widest">{title}</h3>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="p-8 overflow-y-auto text-white/60 leading-relaxed font-medium">
          {children}
        </div>
        
        <div className="p-6 border-t border-white/5 bg-white/5 flex justify-end">
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-[#D4AF37] text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:brightness-110 transition-all shadow-lg active:scale-95"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
