
import React, { useState } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: string;
}

export const Input: React.FC<InputProps> = ({ label, icon, type, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] font-black text-[#D4AF37] ml-1 uppercase tracking-[0.2em]">
        {label}
      </label>
      <div className="relative group">
        <div className={`
          absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors duration-200
          ${isFocused ? 'text-[#D4AF37]' : 'text-white/20'}
        `}>
          {icon && <i className={`${icon} text-sm`}></i>}
        </div>
        
        <input
          type={inputType}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`
            block w-full rounded-2xl border transition-all duration-300 outline-none py-3.5 px-5 text-sm font-medium
            ${icon ? 'pl-11' : ''}
            ${isFocused 
              ? 'border-[#D4AF37] bg-[#D4AF37]/5 text-white shadow-[0_0_20px_rgba(212,175,55,0.1)]' 
              : 'border-white/5 bg-white/5 text-white placeholder:text-white/20'}
          `}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={`
              absolute inset-y-0 right-0 pr-4 flex items-center transition-colors
              ${showPassword ? 'text-[#D4AF37]' : 'text-white/20 hover:text-white/40'}
            `}
          >
            <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
          </button>
        )}
      </div>
    </div>
  );
};
