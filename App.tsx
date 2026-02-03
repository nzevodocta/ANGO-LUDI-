
import React, { useState, useEffect } from 'react';
import { View, User, WithdrawalRequest } from './types';
import { MARKET_TICKER } from './constants';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Tasks from './components/Tasks';
import Withdraw from './components/Withdraw';
import Deposit from './components/Deposit';
import Market from './components/Market';
import Team from './components/Team';
import Admin from './components/Admin';
import Consulting from './components/Consulting';
import Login from './components/Login';

const INITIAL_USER: User = {
  phone: '',
  name: '',
  balance: 0,
  vipLevel: 0,
  isLoggedIn: false,
  isAdmin: false,
  tasksCompleted: 0,
  lastTaskDate: '',
};

const VIEW_SEQUENCE = [View.DASHBOARD, View.TASKS, View.MARKET, View.CONSULTING, View.TEAM];

const App: React.FC = () => {
  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem('angoludi_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [currentView, setCurrentView] = useState<View>(() => {
    return user.isLoggedIn ? View.DASHBOARD : View.LOGIN;
  });

  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('angoludi_all_users');
    return saved ? JSON.parse(saved) : [];
  });

  const [announcement, setAnnouncement] = useState<string>(() => {
    return localStorage.getItem('angoludi_announcement') || "BEM-VINDO À ANGO-LUDI - O FUTURO DOS SEUS INVESTIMENTOS COMEÇA AQUI!";
  });

  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>(() => {
    const saved = localStorage.getItem('angoludi_withdrawals');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('angoludi_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('angoludi_all_users', JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    localStorage.setItem('angoludi_announcement', announcement);
  }, [announcement]);

  useEffect(() => {
    localStorage.setItem('angoludi_withdrawals', JSON.stringify(withdrawals));
  }, [withdrawals]);

  const navigate = (view: View) => {
    if (!user.isLoggedIn && view !== View.LOGIN) {
      setCurrentView(View.LOGIN);
    } else {
      setCurrentView(view);
    }
    window.scrollTo(0, 0);
  };

  const logout = () => {
    setUser(INITIAL_USER);
    setCurrentView(View.LOGIN);
  };

  const handleNext = () => {
    const currentIndex = VIEW_SEQUENCE.indexOf(currentView);
    if (currentIndex === -1) {
      navigate(View.DASHBOARD);
      return;
    }
    const nextIndex = (currentIndex + 1) % VIEW_SEQUENCE.length;
    navigate(VIEW_SEQUENCE[nextIndex]);
  };

  const handleBack = () => {
    const currentIndex = VIEW_SEQUENCE.indexOf(currentView);
    if (currentIndex === -1) {
      navigate(View.DASHBOARD);
      return;
    }
    const prevIndex = (currentIndex - 1 + VIEW_SEQUENCE.length) % VIEW_SEQUENCE.length;
    navigate(VIEW_SEQUENCE[prevIndex]);
  };

  const renderView = () => {
    if (!user.isLoggedIn) return <Login setUser={setUser} setAllUsers={setAllUsers} navigate={navigate} />;

    switch (currentView) {
      case View.DASHBOARD: return <Dashboard user={user} navigate={navigate} announcement={announcement} />;
      case View.TASKS: return <Tasks user={user} setUser={setUser} />;
      case View.WITHDRAW: return <Withdraw user={user} setUser={setUser} setWithdrawals={setWithdrawals} />;
      case View.DEPOSIT: return <Deposit />;
      case View.MARKET: return <Market user={user} setUser={setUser} />;
      case View.TEAM: return <Team user={user} />;
      case View.ADMIN: return (
        <Admin 
          allUsers={allUsers} 
          setAllUsers={setAllUsers} 
          setUser={setUser} 
          user={user} 
          announcement={announcement} 
          setAnnouncement={setAnnouncement} 
          withdrawals={withdrawals}
          setWithdrawals={setWithdrawals}
        />
      );
      case View.CONSULTING: return <Consulting />;
      default: return <Dashboard user={user} navigate={navigate} announcement={announcement} />;
    }
  };

  const NavButton = ({ target, label, icon }: { target: View, label: string, icon: string }) => {
    const isActive = currentView === target;
    return (
      <button 
        onClick={() => navigate(target)} 
        className={`flex-1 flex flex-col items-center justify-center py-3 border-r-2 last:border-r-0 border-black transition-all ${
          isActive ? 'bg-yellow-400' : 'bg-white hover:bg-neutral-50'
        }`}
      >
        <span className={`text-2xl mb-1 ${isActive ? 'scale-110' : ''}`}>{icon}</span>
        <span className={`text-[10px] md:text-xs font-black uppercase tracking-tighter ${isActive ? 'text-black' : 'text-neutral-500'}`}>
          {label}
        </span>
      </button>
    );
  };

  const isMainView = VIEW_SEQUENCE.includes(currentView);

  return (
    <div className="min-h-screen flex flex-col font-['Space_Grotesk'] selection:bg-yellow-400">
      {/* Ticker - Now including global announcement */}
      <div className="bg-black text-yellow-400 py-3 overflow-hidden border-b-4 border-black z-50">
        <div className="animate-marquee whitespace-nowrap inline-flex gap-12 font-bold text-sm tracking-widest uppercase">
          <span className="text-white bg-red-600 px-2">ANÚNCIO: {announcement}</span>
          {MARKET_TICKER.concat(MARKET_TICKER).map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>

      <Navbar user={user} currentView={currentView} navigate={navigate} logout={logout} />

      <main className="flex-grow pb-32">
        {renderView()}

        {user.isLoggedIn && isMainView && !user.isAdmin && (
          <div className="max-w-4xl mx-auto px-4 py-8 flex gap-4">
             <button onClick={handleBack} className="flex-1 bg-white border-4 border-black py-4 font-black uppercase shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center justify-center gap-2">← Voltar</button>
             <button onClick={handleNext} className="flex-1 bg-yellow-400 border-4 border-black py-4 font-black uppercase shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center justify-center gap-2">Avançar →</button>
          </div>
        )}
      </main>

      {user.isLoggedIn && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-black z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.1)]">
           <div className="max-w-4xl mx-auto flex">
              <NavButton target={View.DASHBOARD} label="Painel" icon="🏠" />
              <NavButton target={View.TASKS} label="Ovos" icon="🥚" />
              <NavButton target={View.MARKET} label="VIP" icon="💎" />
              <NavButton target={View.CONSULTING} label="IA Consultor" icon="🤖" />
              <NavButton target={View.TEAM} label="Equipa" icon="👥" />
           </div>
        </nav>
      )}

      <footer className="bg-black text-white p-12 pb-40 md:pb-36 border-t-4 border-yellow-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-2xl font-black text-yellow-400 mb-4 tracking-tighter italic underline decoration-yellow-400">ANGO-LUDI</h2>
            <p className="text-gray-400 text-sm leading-relaxed">A maior plataforma de investimentos gamificados de Angola.</p>
          </div>
          <div>
            <h3 className="font-bold text-yellow-400 uppercase mb-4 tracking-widest border-b border-white/20 pb-2">Suporte Oficial</h3>
            <ul className="space-y-4 text-sm">
              <li><a href="https://wa.me/244926558691" target="_blank" className="group flex items-center gap-3 transition-colors hover:text-yellow-400"><span className="bg-green-500 text-black px-2 py-0.5 font-black text-[10px] uppercase border border-white group-hover:bg-yellow-400">WA</span><span>+244 926 558 691</span></a></li>
              <li><a href="mailto:tradelude@gmail.com" className="group flex items-center gap-3 transition-colors hover:text-yellow-400"><span className="bg-blue-500 text-white px-2 py-0.5 font-black text-[10px] uppercase border border-white group-hover:bg-yellow-400 group-hover:text-black">Email</span><span>tradelude@gmail.com</span></a></li>
            </ul>
          </div>
          <div className="text-right flex flex-col justify-between">
             <div className="mb-4">
                <span className="text-[10px] uppercase text-gray-500 font-black block">Status do Sistema</span>
                <span className="text-xs text-green-400 font-bold uppercase tracking-widest animate-pulse">● Servidores Online</span>
             </div>
             <div><p className="text-[10px] uppercase text-gray-500">© 2024 Ango-Ludi Investments.</p></div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
