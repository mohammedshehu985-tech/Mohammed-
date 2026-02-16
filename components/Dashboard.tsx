
import React, { useState, useEffect } from 'react';
import { RechargeModal } from './RechargeModal';
import { WithdrawModal } from './WithdrawModal';
import { ConfirmInvestModal } from './ConfirmInvestModal';
import { OrdersModal } from './OrdersModal';
import { SupportModal } from './SupportModal';
import { SecurityLevelModal } from './SecurityLevelModal';
import { UpgradeSecurityModal } from './UpgradeSecurityModal';
import { ManagerModal } from './ManagerModal';
import { Button } from './Button';

interface DashboardProps {
  balance: number;
  user: { name: string; phone: string; email: string } | null;
  onLogout: () => void;
  setBalance: React.Dispatch<React.SetStateAction<number>>;
}

type TabType = 'home' | 'tasks' | 'about' | 'profile';

const HEADER_IMAGES = [
  'https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1589758438368-0ad531db3366?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1639754390580-2e7437267698?q=80&w=1920&auto=format&fit=crop'
];

export const Dashboard: React.FC<DashboardProps> = ({ balance, user, onLogout, setBalance }) => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [showRecharge, setShowRecharge] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [showSecurity, setShowSecurity] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [showManager, setShowManager] = useState(false);
  const [selectedInvestment, setSelectedInvestment] = useState<any | null>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [headerImageIndex, setHeaderImageIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setHeaderImageIndex((prevIndex) => (prevIndex + 1) % HEADER_IMAGES.length);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  const handleConfirmInvestment = () => {
    if (selectedInvestment) {
      const price = parseFloat(selectedInvestment.price.replace(/,/g, ''));
      if (balance < price) {
          alert('Insufficient funds.');
          return;
      }
      setBalance(prev => prev - price);
      
      const newOrder = {
        id: 'ORD-' + Math.random().toString(36).substring(7).toUpperCase(),
        title: selectedInvestment.title,
        price: selectedInvestment.price,
        daily: selectedInvestment.daily,
        total: selectedInvestment.total,
        startDate: new Date().toLocaleDateString('en-GB'),
        daysRemaining: 30,
        status: 'Earning'
      };
      
      setOrders(prev => [newOrder, ...prev]);
      alert(`Successfully opened ${selectedInvestment.title}!`);
      setSelectedInvestment(null);
    }
  };

  const investments = [
    { title: "Gold Portfolio I", price: "40.00", revenue: "30 Days", daily: "3.00", total: "90.00", image: "https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=1200&auto=format&fit=crop", tag: "Starter" },
    { title: "Premium Bars", price: "150.00", revenue: "30 Days", daily: "14.00", total: "420.00", image: "https://images.unsplash.com/photo-1589758438368-0ad531db3366?q=80&w=1200&auto=format&fit=crop", tag: "Popular" },
    { title: "Imperial Reserve", price: "500.00", revenue: "30 Days", daily: "48.00", total: "1,440.00", image: "https://images.unsplash.com/photo-1639754390580-2e7437267698?q=80&w=1200&auto=format&fit=crop", tag: "VIP" },
    { title: "Sovereign Mint", price: "1,200.00", revenue: "30 Days", daily: "125.00", total: "3,750.00", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop", tag: "Elite" }
  ];

  const securityFeatures = [
    { title: 'AES-256 Encryption', status: 'Active', icon: 'fa-shield-halved', desc: 'Military-grade end-to-end encryption for all transaction data.', color: 'text-[#D4AF37]' },
    { title: '2FA Protocol', status: 'Verified', icon: 'fa-key', desc: 'Multi-factor authentication required for all capital liquidations.', color: 'text-[#3d8c40]' },
    { title: 'AML Compliance', status: 'Certified', icon: 'fa-user-check', desc: 'Anti-Money Laundering monitoring for institutional accounts.', color: 'text-blue-500' },
    { title: 'Cold Storage Vaults', status: 'Secure', icon: 'fa-vault', desc: '98% of assets stored in offline systems.', color: 'text-purple-500' }
  ];

  const totalIncome = orders.reduce((acc, order) => {
    const totalVal = parseFloat(order.total.replace(/,/g, ''));
    return acc + (isNaN(totalVal) ? 0 : totalVal);
  }, 0);

  const renderHome = () => (
    <div className="px-6 py-10 pb-32">
      <div className="flex flex-col space-y-8">
        <div className="bg-[#111] rounded-[2.5rem] border border-[#D4AF37]/30 p-6 flex items-center space-x-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-2xl flex items-center justify-center text-[#D4AF37] text-2xl border border-[#D4AF37]/20 flex-shrink-0">
            <i className="fas fa-user-tie"></i>
          </div>
          <div className="flex-1">
            <h4 className="text-white font-black text-sm uppercase tracking-tight">Personal Advisor</h4>
            <p className="text-white/40 text-[9px] font-bold uppercase tracking-widest mt-1">Need assistance? Chat with your dedicated manager.</p>
            <button 
              onClick={() => setShowManager(true)}
              className="mt-3 text-[#D4AF37] text-[10px] font-black uppercase tracking-widest flex items-center group-hover:translate-x-1 transition-transform"
            >
              Contact Now <i className="fas fa-chevron-right ml-2 text-[8px]"></i>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between px-2">
          <h3 className="text-white font-black text-lg uppercase tracking-tight">INVESTMENT HOME</h3>
          <div className="flex items-center space-x-2 text-[#D4AF37] text-[10px] font-black uppercase tracking-widest bg-[#D4AF37]/10 px-3 py-1 rounded-full border border-[#D4AF37]/20">
            <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse"></span>
            <span>Live Markets</span>
          </div>
        </div>

        {investments.map((inv, idx) => (
          <div key={idx} className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 transition-all duration-500 group h-[380px]">
            <div className="absolute inset-0 z-0">
              <img src={inv.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt={inv.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
            </div>

            <div className="absolute top-6 right-6 z-10">
              <div className="bg-[#D4AF37] text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg border border-white/20">
                {inv.tag}
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
              <div className="bg-white/5 backdrop-blur-3xl rounded-[2rem] p-5 border border-white/10 shadow-2xl space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-white font-black text-lg tracking-tight uppercase">{inv.title}</h3>
                    <div className="flex items-center space-x-2">
                      <i className="fas fa-calendar-alt text-[#D4AF37] text-[7px]"></i>
                      <p className="text-white/40 text-[8px] font-black uppercase tracking-widest">{inv.revenue} Term Lock</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-black/40 p-2.5 rounded-xl border border-white/5">
                    <p className="text-[#D4AF37] text-[7px] font-black uppercase tracking-widest mb-0.5">Price</p>
                    <p className="text-white font-black text-[11px]">GHS {inv.price}</p>
                  </div>
                  <div className="bg-black/40 p-2.5 rounded-xl border border-white/5">
                    <p className="text-[#3d8c40] text-[7px] font-black uppercase tracking-widest mb-0.5">Daily</p>
                    <p className="text-white font-black text-[11px]">GHS {inv.daily}</p>
                  </div>
                  <div className="bg-black/40 p-2.5 rounded-xl border border-white/5">
                    <p className="text-[#D4AF37] text-[7px] font-black uppercase tracking-widest mb-0.5">Total</p>
                    <p className="text-white font-black text-[11px]">GHS {inv.total}</p>
                  </div>
                  <div className="bg-black/40 p-2.5 rounded-xl border border-white/5">
                    <p className="text-white/40 text-[7px] font-black uppercase tracking-widest mb-0.5">Cycle</p>
                    <p className="text-white font-black text-[11px]">{inv.revenue}</p>
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedInvestment(inv)} 
                  className="w-full bg-white text-black py-3.5 rounded-xl font-black text-[9px] tracking-[0.2em] uppercase transition-all shadow-xl hover:bg-[#D4AF37] hover:text-white active:scale-[0.98]"
                >
                  Invest Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-[#050505] flex flex-col font-sans overflow-x-hidden">
      <div className="sticky top-0 px-6 pt-12 pb-8 shadow-[0_25px_60px_rgba(0,0,0,0.6)] rounded-b-[3.5rem] z-20 transition-all duration-1000 overflow-hidden relative border-b border-[#D4AF37]/20 bg-[#111]">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-[2000ms] animate-slow-zoom opacity-20" 
          style={{ backgroundImage: `url('${HEADER_IMAGES[headerImageIndex]}')` }}
        ></div>
        <div className="absolute inset-0 z-0 bg-gradient-to-tr from-[#050505] via-transparent to-[#D4AF37]/10"></div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-white rounded-2xl flex flex-col items-center justify-center p-1.5 shadow-xl border border-[#D4AF37]/30 flex-shrink-0">
                 <div className="flex items-center space-x-1"><i className="fas fa-coins text-[#D4AF37] text-lg"></i><span className="text-black font-black text-[10px] leading-none uppercase">Gold</span></div>
                 <span className="text-gray-400 text-[7px] font-black uppercase mt-1">Option</span>
              </div>
              <div>
                <h2 className="text-lg font-black tracking-tight uppercase text-white truncate max-w-[150px]">
                  {user?.name || 'Gold Investor'}
                </h2>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="w-1.5 h-1.5 bg-[#3d8c40] rounded-full"></span>
                  <p className="text-white/40 text-[8px] font-black uppercase tracking-[0.2em]">Institutional Access</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setShowSupport(true)} 
                className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-[#D4AF37] hover:bg-white/10 transition-all border border-white/10 backdrop-blur-md"
              >
                <i className="fas fa-headset text-lg"></i>
              </button>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-3xl p-6 rounded-[2.5rem] border border-white/10 relative overflow-hidden group shadow-2xl mb-8">
            <div className="grid grid-cols-2 gap-4 relative z-10 divide-x divide-white/10">
              <div className="space-y-1">
                <p className="text-[9px] text-[#D4AF37] font-black uppercase tracking-widest opacity-80">Available Balance</p>
                <p className="text-2xl font-black text-white tabular-nums tracking-tighter">GHS {balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              </div>
              <div className="space-y-1 pl-4">
                <p className="text-[9px] text-[#3d8c40] font-black uppercase tracking-widest opacity-80">Total Income</p>
                <p className="text-2xl font-black text-white tabular-nums tracking-tighter">GHS {totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              </div>
            </div>
            
            <div className="mt-6 flex items-center justify-between text-[8px] font-black uppercase tracking-widest text-white/30 relative z-10">
              <div className="flex items-center space-x-2">
                <i className="fas fa-lock"></i>
                <span>Vault ID: {Math.random().toString(36).substring(7).toUpperCase()}</span>
              </div>
              <div className="bg-[#D4AF37]/20 px-2 py-0.5 rounded border border-[#D4AF37]/30 text-[#D4AF37]">
                Secured
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center bg-black/40 p-4 rounded-[2rem] border border-white/5 backdrop-blur-xl">
            {[
              { id: 'recharge', icon: 'fas fa-credit-card', label: 'Recharge', action: () => setShowRecharge(true) },
              { id: 'withdraw', icon: 'fas fa-wallet', label: 'Withdraw', action: () => setShowWithdraw(true) },
              { id: 'orders', icon: 'fas fa-inbox', label: 'Inbox', action: () => setShowOrders(true) },
              { id: 'telegram', icon: 'fab fa-telegram', label: 'Telegram', action: () => window.open('https://t.me/goldoptionglobal', '_blank') },
              { id: 'manager', icon: 'fas fa-user-tie', label: 'Advisor', action: () => setShowManager(true) },
            ].map((btn) => (
              <div key={btn.id} onClick={btn.action} className="flex flex-col items-center group cursor-pointer transition-all active:scale-90 px-2.5">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${btn.id === 'recharge' ? 'bg-[#D4AF37] text-white shadow-[0_0_20px_rgba(212,175,55,0.6)] border border-white/20' : 'bg-white/5 text-white/40 hover:text-[#D4AF37] border border-white/10'} transition-all`}>
                  <i className={`${btn.icon} ${btn.id === 'telegram' ? 'text-[#0088cc]' : btn.id === 'manager' ? 'text-[#D4AF37]' : ''} text-sm`}></i>
                </div>
                <span className="text-[7px] text-white/30 font-black uppercase tracking-widest mt-2 group-hover:text-white transition-colors">{btn.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 bg-[#050505] relative overflow-y-auto">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'profile' && (
          <div className="px-6 py-10 pb-32 animate-in fade-in duration-500 space-y-6">
             <div className="bg-[#111] p-8 rounded-[2.5rem] border border-white/5 text-center flex flex-col items-center">
                <div className="w-20 h-20 bg-white/5 rounded-full border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] text-3xl mb-4">
                  <i className="fas fa-user-shield"></i>
                </div>
                <h3 className="text-white font-black text-xl uppercase tracking-tight">{user?.name}</h3>
                <p className="text-white/40 text-[9px] font-black uppercase tracking-widest mt-2">{user?.email}</p>
             </div>
             
             <div className="space-y-4">
                <button onClick={() => setShowOrders(true)} className="w-full bg-[#111] p-6 rounded-[2rem] border border-white/5 flex items-center justify-between text-white group hover:bg-white/5 transition-all">
                  <div className="flex items-center space-x-4">
                    <i className="fas fa-inbox text-[#D4AF37]"></i>
                    <span className="text-sm font-black uppercase tracking-tight">Inbox</span>
                  </div>
                  <i className="fas fa-chevron-right text-white/20 group-hover:translate-x-1 transition-transform"></i>
                </button>
                <button onClick={() => setShowManager(true)} className="w-full bg-[#111] p-6 rounded-[2rem] border border-white/5 flex items-center justify-between text-white group hover:bg-white/5 transition-all">
                  <div className="flex items-center space-x-4">
                    <i className="fas fa-user-tie text-[#D4AF37]"></i>
                    <span className="text-sm font-black uppercase tracking-tight">Dedicated Advisor</span>
                  </div>
                  <i className="fas fa-chevron-right text-white/20 group-hover:translate-x-1 transition-transform"></i>
                </button>
                <button onClick={() => setActiveTab('about')} className="w-full bg-[#111] p-6 rounded-[2rem] border border-white/5 flex items-center justify-between text-white group hover:bg-white/5 transition-all">
                  <div className="flex items-center space-x-4">
                    <i className="fas fa-shield-halved text-[#D4AF37]"></i>
                    <span className="text-sm font-black uppercase tracking-tight">Security Center</span>
                  </div>
                  <i className="fas fa-chevron-right text-white/20 group-hover:translate-x-1 transition-transform"></i>
                </button>
                <button onClick={onLogout} className="w-full bg-red-500/10 p-6 rounded-[2rem] border border-red-500/20 text-red-500 flex items-center justify-center space-x-3 hover:bg-red-500/20 transition-all font-black uppercase text-xs tracking-widest">
                  <i className="fas fa-power-off"></i>
                  <span>Sign Out</span>
                </button>
             </div>
          </div>
        )}
        {activeTab === 'tasks' && <div className="p-12 text-center text-white/20 font-black uppercase text-xs tracking-[0.5em]">Missions Terminal Offline</div>}
        {activeTab === 'about' && (
          <div className="px-6 py-10 pb-32 animate-in fade-in duration-500 space-y-8">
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
                <h3 className="text-white font-black text-2xl uppercase tracking-tight">SECURITY CENTER</h3>
                <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Protected by Global Assets Protocol</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {securityFeatures.map((feature, idx) => (
                <div key={idx} className="bg-[#111] p-6 rounded-[2rem] border border-white/5 flex items-start space-x-4 group hover:bg-white/5 transition-all">
                  <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${feature.color} text-2xl border border-white/5 group-hover:scale-110 transition-transform`}>
                    <i className={`fas ${feature.icon}`}></i>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white font-black text-sm uppercase tracking-tight">{feature.title}</span>
                      <span className={`${feature.color} text-[8px] font-black uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded-full border border-white/5`}>{feature.status}</span>
                    </div>
                    <p className="text-white/40 text-xs leading-relaxed font-medium">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#D4AF37]/5 p-6 rounded-[2rem] border border-[#D4AF37]/20 space-y-4">
              <div className="flex items-center space-x-3 text-[#D4AF37]">
                <i className="fas fa-circle-exclamation text-xs"></i>
                <span className="text-[10px] font-black uppercase tracking-widest">Upgrade Intelligence</span>
              </div>
              <p className="text-white/60 text-xs leading-relaxed">
                Unlock <span className="text-white font-bold">Level 4: Institutional Shield</span> to access priority withdrawal queues and lower auditing fees.
              </p>
              <Button onClick={() => setShowUpgrade(true)} className="!py-4">
                UPGRADE SECURITY LEVEL
              </Button>
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-[#0a0a0a]/95 backdrop-blur-3xl border-t border-white/5 flex justify-between items-center px-10 py-6 z-50">
        {[
          { id: 'home', icon: 'fas fa-house', label: 'HOME' },
          { id: 'tasks', icon: 'fas fa-trophy', label: 'Tasks' },
          { id: 'about', icon: 'fas fa-shield-heart', label: 'Security' },
          { id: 'profile', icon: 'fas fa-user-tie', label: 'PROFILE' }
        ].map((tab) => (
          <div key={tab.id} onClick={() => setActiveTab(tab.id as TabType)} className={`flex flex-col items-center space-y-1.5 transition-all cursor-pointer ${activeTab === tab.id ? 'text-[#D4AF37] scale-110' : 'text-white/20'}`}>
            <i className={`${tab.icon} text-xl`}></i>
            <span className="text-[7px] font-black uppercase tracking-[0.2em]">{tab.label}</span>
          </div>
        ))}
      </div>

      <RechargeModal 
        isOpen={showRecharge} 
        onClose={() => setShowRecharge(false)} 
        onSuccess={(amt) => setBalance(prev => prev + amt)} 
        onContactSupport={() => { setShowRecharge(false); setShowSupport(true); }}
      />
      <WithdrawModal isOpen={showWithdraw} onClose={() => setShowWithdraw(false)} balance={balance} />
      <OrdersModal isOpen={showOrders} onClose={() => setShowOrders(false)} orders={orders} />
      <SupportModal isOpen={showSupport} onClose={() => setShowSupport(false)} onContactManager={() => { setShowSupport(false); setShowManager(true); }} />
      <SecurityLevelModal isOpen={showSecurity} onClose={() => setShowSecurity(false)} onUpgrade={() => setShowUpgrade(true)} />
      <UpgradeSecurityModal isOpen={showUpgrade} onClose={() => setShowUpgrade(false)} />
      <ManagerModal isOpen={showManager} onClose={() => setShowManager(false)} />
      <ConfirmInvestModal isOpen={selectedInvestment !== null} onClose={() => setSelectedInvestment(null)} investment={selectedInvestment} balance={balance} onConfirm={handleConfirmInvestment} onRecharge={() => { setSelectedInvestment(null); setShowRecharge(true); }} />

      <style>{`
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};
