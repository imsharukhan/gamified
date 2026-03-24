import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { User, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const navItems = [
  { name: 'Dashboard', path: '/', emoji: '🏠' },
  { name: 'Daily Problem', path: '/problem', emoji: '💻' },
  { name: 'Leaderboard', path: '/leaderboard', emoji: '🏆' },
  { name: 'Build Zone', path: '/build', emoji: '🛠️' },
];

const pageTitles = {
  '/': 'Dashboard',
  '/problem': 'Daily Problem',
  '/leaderboard': 'Leaderboard',
  '/build': 'Build Zone'
};

export default function Layout() {
  const { user, addCoins } = useAppContext();
  const location = useLocation();
  const [profileOpen, setProfileOpen] = useState(false);

  // 1. Welcome Toast & Initial Coin
  const [showWelcome, setShowWelcome] = useState(false);
  const hasMounted = useRef(false);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      setShowWelcome(true);
      addCoins(1); // +1 login coin
      setTimeout(() => setShowWelcome(false), 3000);
    }
  }, []);

  // 2. Floating Coin Animation & 3. Milestones
  const prevCoins = useRef(user.coins);
  const [floatingCoins, setFloatingCoins] = useState([]);
  const [milestone, setMilestone] = useState(null);

  useEffect(() => {
    if (user.coins > prevCoins.current) {
      const diff = user.coins - prevCoins.current;
      const id = Date.now();
      
      setFloatingCoins(prev => [...prev, { id, amount: diff }]);
      setTimeout(() => setFloatingCoins(prev => prev.filter(c => c.id !== id)), 1500);

      const milestones = [500, 1000, 2000];
      for (const m of milestones) {
        if (prevCoins.current < m && user.coins >= m) {
          setMilestone(m);
        }
      }
    }
    prevCoins.current = user.coins;
  }, [user.coins]);

  return (
    <div className="flex h-screen bg-[var(--color-brand-bg)] text-[var(--color-text-main)] overflow-hidden flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-[var(--color-brand-border)] bg-[var(--color-brand-card)] shrink-0 z-50">
        <h1 className="text-xl font-bold font-serif text-[var(--color-brand-accent)] truncate">College Quest</h1>
        <div className="flex items-center gap-3 font-bold text-sm shrink-0">
          <span className="text-[var(--color-brand-gold)]">🪙 {user.coins}</span>
          <span className="text-[var(--color-brand-orange)]">🔥 {user.streak}</span>
        </div>
      </div>

      {/* Sidebar - Desktop Left, Mobile Bottom */}
      <nav className="fixed md:static bottom-0 left-0 w-full md:w-[220px] bg-[var(--color-brand-card)] border-t md:border-t-0 md:border-r border-[var(--color-brand-border)] flex md:flex-col justify-between shrink-0 z-40 md:h-full pb-safe">
        <div className="p-2 md:p-6 flex flex-row md:flex-col w-full justify-around md:justify-start gap-1 md:gap-2">
          <h1 className="hidden md:block text-2xl font-bold font-serif mb-8 text-[var(--color-brand-accent)] whitespace-nowrap">College Quest</h1>
          
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={`flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:px-4 md:py-3 rounded-xl smooth-hover flex-1 md:flex-none ${
                  isActive ? 'bg-[var(--color-brand-accent)] text-white' : 'text-[var(--color-text-sub)] hover:bg-[#f1f5ff] hover:text-[var(--color-brand-accent)]'
                }`}
              >
                <span className="text-xl md:text-xl">{item.emoji}</span>
                <span className="text-[10px] md:text-base font-medium whitespace-nowrap hidden sm:block md:block leading-tight">{item.name}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Global floating coins absolute origin for bottom nav (Mobile) */}
        <div className="md:hidden absolute -top-10 right-10 z-50 pointer-events-none">
           {floatingCoins.map(fc => (
              <div key={fc.id} className="text-[var(--color-brand-gold)] text-xl font-bold animate-floating-coin drop-shadow-md absolute">
                +{fc.amount} 🪙
              </div>
           ))}
        </div>

        <div className="hidden md:block p-6 border-t border-[var(--color-brand-border)] bg-[#f1f5ff]">
          <div className="flex items-center justify-between mb-2">
            <div className="relative">
              <span className="flex items-center gap-2 text-[var(--color-brand-gold)] font-bold">
                🪙 {user.coins}
              </span>
              {/* Desktop Floating Coins */}
              {floatingCoins.map(fc => (
                <div key={fc.id} className="absolute -top-8 left-0 text-[var(--color-brand-gold)] font-bold animate-floating-coin pointer-events-none whitespace-nowrap z-50 drop-shadow-md">
                  +{fc.amount} 🪙
                </div>
              ))}
            </div>
            <span className="flex items-center gap-2 text-[var(--color-brand-orange)] font-bold">
              🔥 {user.streak}
            </span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden pb-[60px] md:pb-0">
        {/* Desktop Top Bar */}
        <header className="hidden md:flex h-[80px] border-b border-[var(--color-brand-border)] bg-[var(--color-brand-bg)] items-center justify-between px-8 shrink-0 relative z-30">
          <h2 className="text-2xl font-serif font-bold text-[var(--color-text-main)]">
            {pageTitles[location.pathname] || 'College Quest'}
          </h2>
          
          <div className="relative">
            <button 
              onClick={() => setProfileOpen(!profileOpen)}
              className="w-10 h-10 rounded-full bg-white border border-[var(--color-brand-border)] flex items-center justify-center hover:bg-[#f1f5ff] text-[var(--color-text-main)] transition-colors"
            >
              <User size={20} />
            </button>
            
            {/* Profile Dropdown */}
            {profileOpen && (
              <div className="absolute top-14 right-0 w-64 bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] rounded-xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.06)] z-50 animate-in slide-in-from-top-2 duration-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-brand-accent)] flex items-center justify-center text-xl font-bold text-white">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-bold text-[var(--color-text-main)]">{user.name}</h4>
                    <p className="text-xs text-[var(--color-text-sub)]">{user.college}</p>
                  </div>
                </div>
                <div className="space-y-3 text-sm text-[var(--color-text-sub)]">
                  <div className="flex justify-between"><span>Dept:</span><span className="text-[var(--color-text-main)] font-medium">{user.department}</span></div>
                  <div className="flex justify-between"><span>Year:</span><span className="text-[var(--color-text-main)] font-medium">{user.year}</span></div>
                  <div className="w-full h-px bg-[var(--color-brand-border)] my-2"></div>
                  <div className="flex justify-between"><span>Coins:</span><span className="text-[var(--color-brand-gold)] font-bold">🪙 {user.coins}</span></div>
                  <div className="flex justify-between"><span>Streak:</span><span className="text-[var(--color-brand-orange)] font-bold">🔥 {user.streak}</span></div>
                  <div className="flex justify-between"><span>Rank:</span><span className="text-[var(--color-brand-accent)] font-bold">#{user.rank} / {user.totalStudents}</span></div>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Mobile Page Title Header */}
        <div className="md:hidden px-4 py-4 bg-[var(--color-brand-bg)] shrink-0 flex justify-between items-center border-b border-[var(--color-brand-border)] relative z-20">
           <h2 className="text-xl font-serif font-bold text-[var(--color-text-main)]">{pageTitles[location.pathname] || 'College Quest'}</h2>
           <button onClick={() => setProfileOpen(!profileOpen)} className="w-8 h-8 rounded-full bg-[var(--color-brand-accent)] text-white flex items-center justify-center text-sm font-bold shadow-sm">
              {user.name[0]}
           </button>
           
           {/* Mobile Profile Dropdown Overlay */}
           {profileOpen && (
             <div className="fixed inset-0 z-50 bg-white/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in" onClick={() => setProfileOpen(false)}>
                <div className="bg-[var(--color-brand-card)] w-full max-w-sm rounded-2xl border border-[var(--color-brand-border)] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)] relative" onClick={e => e.stopPropagation()}>
                  <button className="absolute top-4 right-4 bg-gray-100 rounded-full p-2 text-gray-500 hover:text-gray-800" onClick={() => setProfileOpen(false)}><X size={16} /></button>
                  <div className="flex flex-col items-center gap-2 mb-6 text-center mt-2">
                    <div className="w-20 h-20 rounded-full bg-[var(--color-brand-accent)] flex items-center justify-center text-3xl font-bold mb-2 shadow-sm text-white">
                       {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <h4 className="font-bold text-2xl text-[var(--color-text-main)]">{user.name}</h4>
                    <p className="text-[var(--color-text-sub)]">{user.college} • {user.department}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="bg-[#f8f9ff] p-4 rounded-xl text-center border border-[var(--color-brand-border)]"><p className="text-[var(--color-text-sub)] text-xs uppercase mb-1 font-bold">Coins</p><p className="font-bold text-[var(--color-brand-gold)] text-xl">🪙 {user.coins}</p></div>
                     <div className="bg-[#f8f9ff] p-4 rounded-xl text-center border border-[var(--color-brand-border)]"><p className="text-[var(--color-text-sub)] text-xs uppercase mb-1 font-bold">Streak</p><p className="font-bold text-[var(--color-brand-orange)] text-xl">🔥 {user.streak}</p></div>
                     <div className="col-span-2 bg-[#f8f9ff] p-4 rounded-xl text-center border border-[var(--color-brand-border)]"><p className="text-[var(--color-text-sub)] text-xs uppercase mb-1 font-bold">Rank</p><p className="font-bold text-[var(--color-brand-accent)] text-xl">🏆 #{user.rank} of {user.totalStudents}</p></div>
                  </div>
                </div>
             </div>
           )}
        </div>
        
        {/* Page Transition Wrapper */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 relative scroll-smooth bg-[var(--color-brand-bg)]">
          <div key={location.pathname} className="animate-in fade-in duration-300 w-full h-full">
            <Outlet />
          </div>
        </div>

      </main>

      {/* 1. Welcome Toast */}
      {showWelcome && (
        <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 bg-white border border-[var(--color-brand-border)] text-[var(--color-text-main)] rounded-2xl px-6 py-4 shadow-[0_4px_20px_rgba(0,0,0,0.1)] font-bold flex flex-col md:flex-row items-center gap-3 animate-in slide-in-from-right duration-500 z-50">
          <span className="text-2xl hidden md:inline">👋</span> 
          <span className="text-center md:text-left">Welcome back {user.name}! <br className="md:hidden"/> <span className="text-[var(--color-brand-gold)]">+1 coin</span> for logging in today!</span>
        </div>
      )}

      {/* 3. Milestone Modal */}
      {milestone && (
        <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in zoom-in duration-500">
           {/* CSS Confetti effect wrapper */}
           <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40 bg-[radial-gradient(#6c63ff_3px,transparent_3px),radial-gradient(#f5c542_3px,transparent_3px),radial-gradient(#ff6b6b_3px,transparent_3px)] bg-[size:60px_60px,80px_80px,50px_50px] [background-position:0_0,20px_20px,40px_10px] animate-pulse"></div>
           
           <div className="bg-[#ffffff] border-2 border-[var(--color-brand-gold)] rounded-[2rem] p-8 max-w-md w-full text-center relative shadow-[0_8px_30px_rgba(245,197,66,0.15)]">
              <div className="text-7xl mb-6 animate-bounce drop-shadow-sm">🎉</div>
              <h3 className="text-4xl font-serif font-bold mb-4 text-[var(--color-brand-gold)]">{milestone} Coins Reached!</h3>
              <p className="text-xl text-[var(--color-text-sub)] mb-8 leading-relaxed">You're on fire! Keep solving problems and rising up the leaderboard!</p>
              
              <button 
                onClick={() => setMilestone(null)}
                className="bg-[var(--color-brand-accent)] text-white text-lg font-bold w-full py-4 rounded-xl shadow-md hover:bg-[#5b52ee] hover:scale-105 transition-transform"
              >
                Keep Going 🚀
              </button>
           </div>
        </div>
      )}

    </div>
  );
}
