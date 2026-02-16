
import React from 'react';

interface Order {
  id: string;
  title: string;
  price: string;
  daily: string;
  total: string;
  startDate: string;
  daysRemaining: number;
  status: 'Earning' | 'Completed' | 'Processing';
}

interface OrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
}

export const OrdersModal: React.FC<OrdersModalProps> = ({ isOpen, onClose, orders }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300"
        onClick={onClose}
      ></div>
      
      {/* Modal Container */}
      <div className="relative bg-[#0a0a0a] w-full max-w-lg h-[85vh] sm:h-[70vh] rounded-t-[3rem] sm:rounded-[3rem] shadow-[0_32px_128px_rgba(0,0,0,1)] overflow-hidden flex flex-col transform transition-all animate-in slide-in-from-bottom duration-500 border border-white/10 border-t-4 border-t-[#D4AF37]">
        
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#D4AF37] rounded-xl flex items-center justify-center text-white text-xl shadow-lg">
              <i className="fas fa-inbox"></i>
            </div>
            <div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight">Investment Inbox</h3>
              <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-widest">Asset Notifications</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-white/40 hover:text-white transition-all"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {orders.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center text-white/10 border border-white/5">
                <i className="fas fa-inbox text-4xl"></i>
              </div>
              <div>
                <p className="text-white/20 font-black uppercase text-xs tracking-widest">Inbox is Empty</p>
                <p className="text-white/10 text-[10px] mt-1 uppercase">Your investment status updates will appear here</p>
              </div>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="bg-white/5 rounded-3xl border border-white/5 overflow-hidden relative group">
                <div className="absolute top-0 right-0 p-4">
                  <div className={`
                    px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest flex items-center space-x-1
                    ${order.status === 'Earning' ? 'bg-[#3d8c40]/10 text-[#3d8c40] border border-[#3d8c40]/20' : 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20'}
                  `}>
                    <span className={`w-1 h-1 rounded-full ${order.status === 'Earning' ? 'bg-[#3d8c40] animate-pulse' : 'bg-[#D4AF37]'}`}></span>
                    <span>{order.status}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-white font-black text-base uppercase tracking-tight">{order.title}</h4>
                      <p className="text-white/20 text-[9px] uppercase font-bold tracking-widest mt-1">ID: {order.id}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="space-y-1">
                      <span className="text-white/20 text-[9px] font-black uppercase tracking-widest block">Daily Profit</span>
                      <p className="text-[#3d8c40] font-black text-sm">GHS {order.daily}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-white/20 text-[9px] font-black uppercase tracking-widest block">Days Remaining</span>
                      <p className="text-white font-black text-sm">{order.daysRemaining} / 30</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-end text-[8px] font-black uppercase tracking-widest">
                      <span className="text-white/20">Cycle Progress</span>
                      <span className="text-[#D4AF37]">{Math.round(((30 - order.daysRemaining) / 30) * 100)}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <div 
                        className="h-full bg-gradient-to-r from-[#D4AF37] to-[#996515] shadow-[0_0_10px_rgba(212,175,55,0.4)] transition-all duration-1000"
                        style={{ width: `${((30 - order.daysRemaining) / 30) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-white/20 text-[8px] font-black uppercase tracking-widest">Total Projection</span>
                      <span className="text-white font-black text-xs">GHS {order.total}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-white/20 text-[8px] font-black uppercase tracking-widest">Active Since</span>
                      <span className="text-white/60 font-black text-[10px]">{order.startDate}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        
        {/* Footer info */}
        <div className="p-6 border-t border-white/5 bg-white/5 flex items-center justify-center space-x-2 text-white/20">
          <i className="fas fa-clock-rotate-left text-xs"></i>
          <span className="text-[9px] font-black uppercase tracking-[0.2em]">Updates occur every 24 hours from activation</span>
        </div>
      </div>
    </div>
  );
};
