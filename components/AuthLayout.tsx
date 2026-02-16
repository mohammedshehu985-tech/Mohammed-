
import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
  mode: 'signin' | 'signup';
}

// Background images reflecting the high-end gold investment theme
const BACKGROUND_IMAGE = 'https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=1920&auto=format&fit=crop';

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children, mode }) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-[#050505] font-sans">
      {/* Cinematic Background Layer */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center animate-ken-burns opacity-40"
          style={{
            backgroundImage: `url('${BACKGROUND_IMAGE}')`,
          }}
        />
        {/* Layered masks for depth */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]"></div>
        
        {/* Subtle gold mesh gradient */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4"></div>
      </div>

      {/* Main Auth Container */}
      <div className="relative z-10 w-full max-w-md px-4 py-12 flex flex-col animate-in fade-in zoom-in-95 duration-700">
        <div className="bg-black/40 backdrop-blur-3xl rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)] flex flex-col p-8 md:p-10 border border-white/10 relative">
          {/* Gold highlight at top */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-[#D4AF37] rounded-full shadow-[0_0_20px_rgba(212,175,55,0.6)]"></div>
          
          <div className="flex flex-col items-center mb-10">
            {/* Premium Logo */}
            <div className="w-20 h-20 bg-white rounded-[1.75rem] flex flex-col items-center justify-center p-2 shadow-[0_15px_40px_rgba(212,175,55,0.3)] mb-6 transform hover:rotate-3 transition-transform duration-500 cursor-pointer border border-[#D4AF37]">
               <div className="flex items-center space-x-1">
                  <i className="fas fa-coins text-[#D4AF37] text-2xl"></i>
                  <span className="text-black font-black text-sm leading-none uppercase tracking-tighter">Gold</span>
               </div>
               <span className="text-gray-400 text-[9px] font-black uppercase mt-1 tracking-[0.3em] leading-tight">Option</span>
            </div>
            
            <h1 className="text-white text-3xl font-black tracking-tighter text-center">
              {mode === 'signin' ? 'Investor Login' : 'Register Account'}
            </h1>
            <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.5em] mt-3 opacity-80">
              Secured Vault Access
            </p>
          </div>
          
          <div className="transition-all duration-500">
            {children}
          </div>
        </div>
        
        {/* Footer info */}
        <div className="mt-10 flex flex-col items-center space-y-4">
          <div className="flex items-center space-x-4 px-4 py-2 bg-white/5 rounded-full border border-white/5 backdrop-blur-md">
            <i className="fas fa-shield-check text-[#D4AF37] text-[10px]"></i>
            <span className="text-white/40 text-[9px] font-black tracking-[0.3em] uppercase">
              End-to-End Encryption Active
            </span>
          </div>
          <p className="text-white/10 text-[8px] font-bold uppercase tracking-[0.2em]">
            &copy; 2025 GOLD OPTION GLOBAL ASSET MANAGEMENT
          </p>
        </div>
      </div>

      <style>{`
        @keyframes ken-burns {
          0% { transform: scale(1.05) translate(0, 0); }
          50% { transform: scale(1.15) translate(-1%, -1%); }
          100% { transform: scale(1.05) translate(0, 0); }
        }
        .animate-ken-burns {
          animation: ken-burns 20s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};
