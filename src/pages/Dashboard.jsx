import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, addCoins, incrementStreak, setSolved } = useAppContext();
  const navigate = useNavigate();

  const handleStartChallenge = () => {
    if (!user.problemSolved) {
      addCoins(10);
      incrementStreak();
      setSolved();
      navigate('/problem');
    }
  };

  const coinsProgress = Math.min((user.coins / 2000) * 100, 100);
  const streakProgress = Math.min((user.streak / 100) * 100, 100);

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] rounded-[14px] p-6 smooth-hover hover:border-[var(--color-brand-gold)] hover:bg-[#f1f5ff] transform transition-all hover:-translate-y-1">
          <p className="text-[var(--color-text-sub)] mb-2 font-medium">Coins</p>
          <h3 className="text-3xl font-bold text-[var(--color-brand-gold)]">🪙 {user.coins}</h3>
        </div>
        <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] rounded-[14px] p-6 smooth-hover hover:border-[var(--color-brand-orange)] hover:bg-[#f1f5ff] transform transition-all hover:-translate-y-1">
          <p className="text-[var(--color-text-sub)] mb-2 font-medium">Streak</p>
          <h3 className="text-3xl font-bold text-[var(--color-brand-orange)]">🔥 {user.streak}</h3>
        </div>
        <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] rounded-[14px] p-6 smooth-hover hover:border-[var(--color-brand-accent)] hover:bg-[#f1f5ff] transform transition-all hover:-translate-y-1">
          <p className="text-[var(--color-text-sub)] mb-2 font-medium">Rank</p>
          <h3 className="text-3xl font-bold text-[var(--color-brand-accent)]">🏆 #{user.rank}</h3>
        </div>
        <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] rounded-[14px] p-6 smooth-hover hover:border-[var(--color-brand-teal)] hover:bg-[#f1f5ff] transform transition-all hover:-translate-y-1">
          <p className="text-[var(--color-text-sub)] mb-2 font-medium">Badges</p>
          <h3 className="text-3xl font-bold text-[var(--color-brand-teal)]">🏅 {user.badges.length}</h3>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] rounded-[14px] p-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-[var(--color-text-main)]">Next Reward</h4>
            <span className="text-sm text-[var(--color-text-sub)]">2000 coins = T-Shirt 👕</span>
          </div>
          <div className="w-full bg-[#e2e8f0] rounded-full h-4 overflow-hidden border border-[var(--color-brand-border)]">
            <div 
              className="bg-[var(--color-brand-accent)] h-4 rounded-full transition-all duration-1000 ease-out shadow-inner"
              style={{ width: `${coinsProgress}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] rounded-[14px] p-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-[var(--color-text-main)]">Next Milestone</h4>
            <span className="text-sm text-[var(--color-text-sub)]">100 streak = Certificate 📜</span>
          </div>
          <div className="w-full bg-[#e2e8f0] rounded-full h-4 overflow-hidden border border-[var(--color-brand-border)]">
            <div 
              className="bg-[var(--color-brand-accent)] h-4 rounded-full transition-all duration-1000 ease-out shadow-inner"
              style={{ width: `${streakProgress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Today's Mission */}
      <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] rounded-[14px] p-8 mt-8 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-2 h-full bg-[var(--color-brand-accent)]"></div>
        <div className="absolute top-1/2 -right-20 w-64 h-64 bg-[var(--color-brand-accent)] rounded-full blur-[100px] opacity-10 group-hover:opacity-20 transition-opacity"></div>
        <h3 className="text-2xl font-serif font-bold mb-4 relative z-10 text-[var(--color-text-main)]">Today's Mission</h3>
        <p className="text-[var(--color-text-sub)] text-lg mb-6 relative z-10">
          Solve today's problem <span className="inline-flex items-center mx-2 text-[var(--color-brand-gold)] font-bold">→ +10 coins</span>
          <span className="inline-flex items-center text-[var(--color-brand-orange)] font-bold">+1 streak</span>
        </p>
        <button 
          onClick={handleStartChallenge}
          disabled={user.problemSolved}
          className={`font-bold py-3 px-6 rounded-xl smooth-hover flex items-center gap-2 transition-all transform active:scale-95 relative z-10 shadow-md ${
            user.problemSolved 
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed shadow-none border border-gray-300' 
              : 'bg-[var(--color-brand-accent)] hover:bg-[#5b52ee] text-white'
          }`}
        >
          {user.problemSolved ? 'Challenge Completed ✅' : 'Start Challenge →'}
        </button>
      </div>
    </div>
  );
}
