
import React from 'react';

interface WelcomeProps {
  onStart: () => void;
}

const WELCOME_BACKGROUND = 'https://images.unsplash.com/photo-1589758438368-0ad531db3366?q=80&w=1920&auto=format&fit=crop';

export const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20 scale-105"
        style={{ backgroundImage: `url('${WELCOME_BACKGROUND}')` }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 space-y-12 max-w-lg w-full">
        <div className="animate-in fade-in slide-in-from-top-12 duration-1000">
          <div className="flex flex-col items-center">
             <div className="w-28 h-28 bg-white rounded-[2rem] flex flex-col items-center justify-center p-4 shadow-[0_20px_50px_rgba(212,175,55,0.4)] mb-10 transform hover:scale-110 transition-transform duration-500 border-2 border-[#D4AF37]">
                <div className="flex items-center space-x-1.5">
                    <i className="fas fa-coins text-[#D4AF37] text-4xl"></i>
                    <span className="text-black font-black text-2xl leading-none uppercase">Gold</span>
                </div>
                <span className="text-gray-400 text-[11px] font-black uppercase mt-1 tracking-[0.2em]">Option</span>
              </div>
            <h1 className="text-white text-5xl font-black tracking-tight mb-2">Gold Option</h1>
            <p className="text-[#D4AF37] text-sm font-black tracking-[0.5em] uppercase opacity-90">Institutional Portfolios</p>
          </div>
        </div>

        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto rounded-full shadow-[0_0_15px_rgba(212,175,55,1)]"></div>
          <h2 className="text-white font-bold text-xl tracking-tight">The Standard in Digital Assets</h2>
          <p className="text-white/60 text-base font-medium leading-relaxed">
            Secure your future with real-time asset management and diversified high-yield gold portfolios.
          </p>
        </div>

        <button 
          onClick={onStart}
          className="group relative w-full py-6 bg-gradient-to-r from-[#D4AF37] to-[#996515] text-white rounded-3xl font-black text-sm tracking-[0.3em] uppercase overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] active:scale-95 shadow-2xl animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-500"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          <span className="relative z-10 flex items-center justify-center">
            Enter the Vault <i className="fas fa-chevron-right ml-4 text-[10px]"></i>
          </span>
        </button>

        <div className="flex items-center space-x-4 opacity-20 animate-in fade-in duration-1000 delay-700">
          <div className="h-px w-8 bg-white"></div>
          <p className="text-white text-[10px] font-black tracking-[0.4em] uppercase">
            Gold Option Global
          </p>
          <div className="h-px w-8 bg-white"></div>
        </div>
      </div>

      {/* Ambient floating particles simulation */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-[#D4AF37] rounded-full blur-[1px] animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-white/20 rounded-full blur-[1px] animate-ping" style={{ animationDuration: '3s' }}></div>
      </div>
    </div>
  );
};
