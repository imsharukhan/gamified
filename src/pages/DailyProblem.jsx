import { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

export default function DailyProblem() {
  const { user, addCoins, incrementStreak, addBadge, setSolved } = useAppContext();
  
  const [inputValue, setInputValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(null);
  
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState({ text: "", type: "success" });
  
  const [show50Modal, setShow50Modal] = useState(false);
  const [show100Modal, setShow100Modal] = useState(false);

  const hasAnswered = user.problemSolved;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (hasAnswered) return;
    
    const cleanedInput = inputValue.replace(/\[|\]|\s/g, '');
    
    if (cleanedInput === "0,1" || cleanedInput === "1,0") {
      setIsCorrect(true);
      setToastMessage({ text: "🔥 +1 Streak! +10 Coins!", type: "success" });
      setShowToast(true);
      
      addCoins(10);
      incrementStreak();
      setSolved();
      
      if (user.badges.length === 0) {
        addBadge("First Solve");
      }
      
      const nextStreak = user.streak + 1;
      if (nextStreak === 50) {
        setTimeout(() => setShow50Modal(true), 1500);
      } else if (nextStreak === 100) {
        setTimeout(() => setShow100Modal(true), 1500);
      }
      
    } else {
      setIsCorrect(false);
    }
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const hasFirstSolve = user.badges.includes("First Solve");
  const has10Streak = user.streak >= 10;
  const has100Streak = user.streak >= 100;

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Header */}
      <div className="flex justify-between items-end border-b border-[var(--color-brand-border)] pb-6 relative z-10">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[var(--color-brand-accent)]">💻 Today's Challenge</h1>
          <p className="text-[var(--color-text-sub)] mt-2">Solve daily to build your streak!</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] rounded-xl px-4 py-2 flex items-center gap-2 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
            <span className="text-[var(--color-brand-gold)] font-bold">🪙 {user.coins}</span>
          </div>
          <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] rounded-xl px-4 py-2 flex items-center gap-2 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
            <span className="text-[var(--color-brand-orange)] font-bold">🔥 {user.streak}</span>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        
        {/* Left: Problem Card */}
        <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] rounded-2xl p-8 flex flex-col">
          <div className="flex flex-wrap items-center gap-4 mb-6">
             <h2 className="text-2xl font-bold text-[var(--color-text-main)]">Two Sum</h2>
             <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full border border-green-200 uppercase tracking-widest">
                Easy
             </span>
          </div>
          
          <div className="space-y-4 text-[var(--color-text-sub)] text-lg leading-relaxed flex-1">
             <p>Given an array of integers <code className="text-[var(--color-brand-accent)] bg-[#f1f5ff] px-2 py-1 rounded font-mono text-sm border border-[var(--color-brand-border)]">nums = [2, 7, 11, 15]</code> and <code className="text-[var(--color-brand-accent)] bg-[#f1f5ff] px-2 py-1 rounded font-mono text-sm border border-[var(--color-brand-border)]">target = 9</code>, return the indices of the two numbers that add up to the target.</p>
             
             <div className="bg-[#f8f9ff] border border-[var(--color-brand-border)] rounded-xl p-5 mt-6 font-mono text-sm">
                <p className="font-bold text-[var(--color-text-main)] uppercase tracking-wider mb-2 font-sans text-xs">Example</p>
                <div className="space-y-2">
                  <p><span className="text-gray-500">Input:</span> nums = [2,7,11,15], target = 9</p>
                  <p><span className="text-gray-500">Output:</span> [0, 1] <span className="text-gray-400">→ because nums[0] + nums[1] = 2 + 7 = 9</span></p>
                </div>
             </div>
          </div>
        </div>

        {/* Right: Answer Input Section */}
        <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] rounded-2xl p-8 flex flex-col justify-center min-h-[300px]">
            {!hasAnswered ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                 <div>
                   <label className="block text-sm font-bold text-[var(--color-text-sub)] uppercase tracking-wider mb-3">Enter your output answer:</label>
                   <input 
                     type="text" 
                     value={inputValue}
                     onChange={(e) => {
                       setInputValue(e.target.value);
                       if (isCorrect === false) setIsCorrect(null);
                     }}
                     placeholder="e.g. [0, 1]" 
                     className={`bg-[#f8f9ff] border ${isCorrect === false ? 'border-red-400 ring-1 ring-red-400 shadow-sm' : 'border-[var(--color-brand-border)] focus:border-[var(--color-brand-accent)] focus:ring-1 focus:ring-[var(--color-brand-accent)]'} text-[var(--color-text-main)] rounded-xl p-4 w-full text-lg outline-none transition-all font-mono`}
                   />
                 </div>
                 
                 {isCorrect === false && (
                    <div className="text-red-600 bg-red-50 border border-red-200 rounded-lg p-4 font-medium animate-in slide-in-from-top-2 flex items-center gap-3">
                       <span className="text-xl">❌</span> Wrong Answer! Expected output: [0, 1]
                    </div>
                 )}

                 <button 
                   type="submit" 
                   className="bg-[var(--color-brand-accent)] hover:bg-[#5b52ee] text-white font-bold py-4 px-6 rounded-xl w-full transition-transform transform active:scale-95 shadow-md text-lg"
                 >
                   Submit Answer
                 </button>
              </form>
            ) : (
              <div className="flex flex-col items-center justify-center space-y-4 h-full text-center animate-in zoom-in duration-500">
                 <div className="w-24 h-24 rounded-full bg-green-50 flex items-center justify-center text-5xl border-4 border-green-500 shadow-sm mb-2">
                    ✅
                 </div>
                 <h3 className="text-3xl font-bold text-green-600">Correct Answer!</h3>
                 <p className="text-green-600 font-medium text-lg">Well done!</p>
                 <div className="w-full h-px bg-[var(--color-brand-border)] my-4"></div>
                 <p className="text-[var(--color-brand-gold)] font-bold text-lg">Come back tomorrow for next challenge!</p>
              </div>
            )}
        </div>
      </div>

      {/* Badge Showcase */}
      <div className="pt-8 relative z-10">
        <h3 className="text-xl font-serif font-bold mb-4 text-[var(--color-text-main)]">Badge Showcase</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className={`p-6 rounded-2xl border flex flex-col items-center gap-3 transition-colors ${hasFirstSolve ? 'bg-[var(--color-brand-card)] border-[var(--color-brand-teal)] shadow-[0_2px_12px_rgba(0,0,0,0.06)]' : 'bg-[#f8f9ff] border-[var(--color-brand-border)] opacity-50 grayscale'}`}>
            <div className="text-4xl">{hasFirstSolve ? '🌱' : '🔒'}</div>
            <h4 className="font-bold text-center text-[var(--color-text-main)]">First Solve</h4>
            <p className="text-sm text-[var(--color-text-sub)] text-center">Solve your first problem</p>
          </div>
          <div className={`p-6 rounded-2xl border flex flex-col items-center gap-3 transition-colors ${has10Streak ? 'bg-[var(--color-brand-card)] border-[var(--color-brand-orange)] shadow-[0_2px_12px_rgba(0,0,0,0.06)]' : 'bg-[#f8f9ff] border-[var(--color-brand-border)] opacity-50 grayscale'}`}>
             <div className="text-4xl">{has10Streak ? '⚡' : '🔒'}</div>
             <h4 className="font-bold text-center text-[var(--color-text-main)]">10 Streak Master</h4>
             <p className="text-sm text-[var(--color-text-sub)] text-center">Achieve a 10-day streak</p>
          </div>
          <div className={`p-6 rounded-2xl border flex flex-col items-center gap-3 transition-colors ${has100Streak ? 'bg-[var(--color-brand-card)] border-[var(--color-brand-gold)] shadow-[0_2px_12px_rgba(0,0,0,0.06)]' : 'bg-[#f8f9ff] border-[var(--color-brand-border)] opacity-50 grayscale'}`}>
             <div className="text-4xl">{has100Streak ? '👑' : '🔒'}</div>
             <h4 className="font-bold text-center text-[var(--color-text-main)]">Century</h4>
             <p className="text-sm text-[var(--color-text-sub)] text-center">Reach 100 streak</p>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-24 md:bottom-8 right-4 md:right-8 animate-in slide-in-from-bottom duration-300 z-50">
          <div className={`rounded-xl px-6 py-4 shadow-[0_4px_20px_rgba(0,0,0,0.1)] font-bold flex items-center gap-3 bg-white border border-[var(--color-brand-border)] ${toastMessage.type === 'success' ? 'text-[var(--color-text-main)]' : 'text-red-600'}`}>
            {toastMessage.text}
          </div>
        </div>
      )}

      {/* 50 Streak Modal */}
      {show50Modal && (
        <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] shadow-[0_4px_30px_rgba(0,0,0,0.1)] rounded-2xl p-8 max-w-md w-full text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-2 bg-[var(--color-brand-orange)]"></div>
             <div className="text-6xl mb-4 animate-bounce">🏅</div>
             <h3 className="text-3xl font-serif font-bold mb-2 text-[var(--color-text-main)]">50 Streak Bonus!</h3>
             <p className="text-[var(--color-text-sub)] mb-6 text-lg">+100 Coins earned for your dedication!</p>
             <button onClick={() => setShow50Modal(false)} className="bg-[var(--color-brand-accent)] text-white font-bold py-3 px-8 rounded-xl w-full smooth-hover hover:scale-105 shadow-md">
               Awesome!
             </button>
          </div>
        </div>
      )}

      {/* 100 Streak Certificate Modal */}
      {show100Modal && (
        <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in zoom-in-95 duration-500">
          <div className="bg-[#fcfaf5] text-[var(--color-text-main)] border-8 border-[#3b3228] rounded-none p-1 shadow-2xl max-w-2xl w-full text-center relative max-h-[90vh] overflow-y-auto mt-[-5rem]">
             <div className="border border-[#3b3228] p-12 relative">
               <div className="text-6xl mb-6">🎓</div>
               <h3 className="text-3xl md:text-4xl font-serif font-bold mb-2 tracking-widest text-[#3b3228] uppercase">Certificate of Achievement</h3>
               <div className="w-20 h-1 bg-[var(--color-brand-accent)] mx-auto my-6"></div>
               <p className="text-xl md:text-2xl mb-6 italic text-gray-700">This is proudly presented to</p>
               <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-[var(--color-brand-accent)]">{user.name}</h2>
               <p className="text-lg md:text-xl text-gray-700 max-w-xl mx-auto mb-8 leading-relaxed">
                 From <span className="font-bold">{user.college}</span>, for unlocking the <span className="font-bold text-[var(--color-brand-orange)]">100 Day Streak</span>. Your consistency and dedication to learning are truly exceptional.
               </p>
               <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-8 mt-12 md:px-8">
                 <div className="text-center md:text-left">
                   <p className="font-bold border-b border-gray-400 pb-1 w-40 text-center mb-1 text-lg text-gray-800">{today}</p>
                   <p className="text-sm text-gray-500 uppercase tracking-wider text-center">Date</p>
                 </div>
                 <div className="w-24 h-24 rounded-full border-4 border-[var(--color-brand-gold)] flex items-center justify-center shrink-0">
                   <span className="text-4xl">👑</span>
                 </div>
                 <div className="text-center md:text-right">
                   <p className="font-serif italic font-bold border-b border-gray-400 pb-1 w-40 text-center mb-1 text-lg text-gray-800">College Quest</p>
                   <p className="text-sm text-gray-500 uppercase tracking-wider text-center">Issuer</p>
                 </div>
               </div>
             </div>
             
             <div className="absolute top-4 right-4 z-50">
               <button onClick={() => setShow100Modal(false)} className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold hover:bg-red-200 cursor-pointer text-xl transition-colors">
                 ✕ 
               </button>
             </div>
          </div>
          
          <div className="absolute top-[85%] left-1/2 -translate-x-1/2 z-50 w-full px-4 md:auto">
            <button onClick={() => setShow100Modal(false)} className="mx-auto bg-[var(--color-brand-gold)] text-white font-bold py-4 px-8 rounded-xl shadow-lg flex items-center justify-center gap-3 hover:scale-105 transition-transform cursor-pointer text-lg whitespace-nowrap">
              ⬇ Download Digital Copy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
