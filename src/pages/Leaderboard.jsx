import { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';

const INITIAL_STUDENTS = [
  { name: "Rahul M", streak: 89, coins: 1840, dept: "CSE" },
  { name: "Priya S", streak: 76, coins: 1520, dept: "CSE" },
  { name: "Arjun K", streak: 65, coins: 1340, dept: "ECE" },
  { name: "Deepika R", streak: 58, coins: 1180, dept: "CSE" },
  { name: "Vikram N", streak: 51, coins: 1020, dept: "MBA" },
  { name: "Sneha P", streak: 44, coins: 890, dept: "ECE" },
  { name: "Karthik L", streak: 38, coins: 760, dept: "CSE" },
  { name: "Divya T", streak: 31, coins: 630, dept: "MBA" },
  { name: "Arun B", streak: 24, coins: 490, dept: "ECE" },
  { name: "Meena C", streak: 18, coins: 360, dept: "CSE" }
];

export default function Leaderboard() {
  const { user } = useAppContext();
  const [filter, setFilter] = useState('ALL');

  const allStudents = useMemo(() => {
    const list = [...INITIAL_STUDENTS, {
      name: user.name,
      streak: user.streak,
      coins: user.coins,
      dept: user.department,
      isCurrentUser: true
    }];
    
    list.sort((a, b) => b.coins - a.coins);
    
    return list.map((s, index) => ({ ...s, rank: index + 1 }));
  }, [user.name, user.streak, user.coins, user.department]);

  const filteredStudents = useMemo(() => {
    if (filter === 'ALL') return allStudents;
    return allStudents.filter(s => s.dept === filter);
  }, [allStudents, filter]);

  const topPerformer = filteredStudents[0];
  const podiumStudents = filteredStudents.slice(0, 3);
  const tableStudents = filteredStudents;

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-500 pb-12">
      
      {/* SECTION 1: Best Student Card */}
      {topPerformer && (
        <div className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] rounded-2xl p-8 relative overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.06)] flex flex-col md:flex-row items-center justify-between gap-6 transform transition-transform hover:-translate-y-1">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[var(--color-brand-accent)] blur-[80px] opacity-10 rounded-full"></div>
          
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-20 h-20 rounded-full bg-[#f8f9ff] border-4 border-[var(--color-brand-gold)] flex items-center justify-center text-3xl font-bold shadow-sm">
              👑
            </div>
            <div>
              <p className="text-[var(--color-brand-accent)] font-bold text-sm tracking-widest uppercase mb-1">Top Performer This Week</p>
              <h2 className="text-3xl font-serif font-bold text-[var(--color-text-main)]">{topPerformer.name} {topPerformer.isCurrentUser && <span className="text-xs bg-[var(--color-brand-accent)] text-white px-2 py-1 rounded-md ml-2 align-middle">YOU</span>}</h2>
              <p className="text-[var(--color-text-sub)] mt-1">{topPerformer.dept} • Rank #{topPerformer.rank}</p>
            </div>
          </div>
          
          <div className="flex gap-4 relative z-10">
            <div className="bg-[#f8f9ff] border border-[var(--color-brand-border)] rounded-xl p-4 min-w-28 text-center shadow-sm">
              <p className="text-[var(--color-text-sub)] text-sm mb-1 font-medium">Coins</p>
              <p className="text-2xl font-bold text-[var(--color-brand-gold)]">🪙 {topPerformer.coins}</p>
            </div>
            <div className="bg-[#f8f9ff] border border-[var(--color-brand-border)] rounded-xl p-4 min-w-28 text-center shadow-sm">
              <p className="text-[var(--color-text-sub)] text-sm mb-1 font-medium">Streak</p>
              <p className="text-2xl font-bold text-[var(--color-brand-orange)]">🔥 {topPerformer.streak}</p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: Department Filter */}
      <div className="flex items-center justify-center md:justify-start gap-4 flex-wrap">
        {['ALL', 'CSE', 'ECE', 'MBA'].map(dept => (
          <button
            key={dept}
            onClick={() => setFilter(dept)}
            className={`px-6 py-2.5 rounded-full font-bold transition-all duration-300 shadow-sm ${
              filter === dept 
                ? 'bg-[var(--color-brand-accent)] text-white' 
                : 'bg-white border border-[var(--color-brand-border)] text-[var(--color-text-sub)] hover:text-[var(--color-brand-accent)] hover:border-[var(--color-brand-accent)] hover:bg-[#f1f5ff]'
            }`}
          >
            {dept}
          </button>
        ))}
      </div>

      {/* SECTION 3: Top 3 Podium */}
      <div className="flex flex-col md:flex-row items-end justify-center gap-4 pt-12 pb-8 h-[300px]">
        {/* Rank 2 - Silver (Left) */}
        {podiumStudents[1] && (
          <div className="w-full md:w-1/3 flex flex-col items-center animate-in slide-in-from-bottom-8 duration-500 delay-100">
            <div className="bg-white border border-[var(--color-brand-border)] p-4 rounded-xl mb-4 w-[90%] text-center shadow-[0_2px_12px_rgba(0,0,0,0.06)] relative z-10">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gray-200 text-gray-700 font-bold rounded-full w-10 h-10 flex items-center justify-center text-lg shadow-sm border-2 border-white">2</div>
              <h3 className="font-bold text-lg mt-3 truncate px-2 text-[var(--color-text-main)]">{podiumStudents[1].name}</h3>
              <div className="flex justify-center gap-3 mt-2 text-sm">
                <span className="text-[var(--color-brand-gold)] font-medium">🪙 {podiumStudents[1].coins}</span>
                <span className="text-[var(--color-brand-orange)] font-medium">🔥 {podiumStudents[1].streak}</span>
              </div>
            </div>
            <div className="w-[80%] h-32 bg-[#f1f5ff] border-t-4 border-gray-400 rounded-t-lg flex items-end justify-center pb-4 text-3xl opacity-90 shadow-inner">🥈</div>
          </div>
        )}

        {/* Rank 1 - Gold (Center) */}
        {podiumStudents[0] && (
          <div className="w-full md:w-1/3 flex flex-col items-center animate-in slide-in-from-bottom-12 duration-500 z-20">
            <div className="bg-white border-2 border-[var(--color-brand-gold)] p-5 rounded-xl mb-4 w-full text-center shadow-[0_4px_15px_rgba(245,197,66,0.15)] relative transform -translate-y-4">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[var(--color-brand-gold)] text-white font-bold rounded-full w-12 h-12 flex items-center justify-center text-xl shadow-md border-2 border-white">1</div>
              <h3 className="font-bold text-xl mt-4 truncate px-2 text-[var(--color-brand-gold)]">{podiumStudents[0].name}</h3>
              <div className="flex justify-center gap-4 mt-3 text-base">
                <span className="text-[var(--color-brand-gold)] font-bold">🪙 {podiumStudents[0].coins}</span>
                <span className="text-[var(--color-brand-orange)] font-bold">🔥 {podiumStudents[0].streak}</span>
              </div>
            </div>
            <div className="w-[90%] h-40 bg-yellow-50 border-t-4 border-[var(--color-brand-gold)] rounded-t-lg flex items-end justify-center pb-6 text-4xl shadow-inner">🏆</div>
          </div>
        )}

        {/* Rank 3 - Bronze (Right) */}
        {podiumStudents[2] && (
          <div className="w-full md:w-1/3 flex flex-col items-center animate-in slide-in-from-bottom-4 duration-500 delay-200">
            <div className="bg-white border border-[var(--color-brand-border)] p-4 rounded-xl mb-4 w-[90%] text-center shadow-[0_2px_12px_rgba(0,0,0,0.06)] relative z-10">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#cd7f32] text-white font-bold rounded-full w-10 h-10 flex items-center justify-center text-lg shadow-sm border-2 border-white">3</div>
              <h3 className="font-bold text-lg mt-3 truncate px-2 text-[var(--color-text-main)]">{podiumStudents[2].name}</h3>
              <div className="flex justify-center gap-3 mt-2 text-sm">
                <span className="text-[var(--color-brand-gold)] font-medium">🪙 {podiumStudents[2].coins}</span>
                <span className="text-[var(--color-brand-orange)] font-medium">🔥 {podiumStudents[2].streak}</span>
              </div>
            </div>
            <div className="w-[80%] h-24 bg-orange-50 border-t-4 border-[#cd7f32] rounded-t-lg flex items-end justify-center pb-2 text-3xl shadow-inner">🥉</div>
          </div>
        )}
      </div>

      {/* SECTION 4: Full Table */}
      <div className="bg-white border border-[var(--color-brand-border)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] rounded-2xl overflow-hidden mt-8 transition-all duration-300">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--color-brand-border)] bg-[#f1f5ff]">
                <th className="p-4 font-serif font-bold text-[var(--color-text-main)] pl-8">Rank</th>
                <th className="p-4 font-serif font-bold text-[var(--color-text-main)]">Name</th>
                <th className="p-4 font-serif font-bold text-[var(--color-text-main)]">Dept</th>
                <th className="p-4 font-serif font-bold text-[var(--color-text-main)] text-right">Streak 🔥</th>
                <th className="p-4 font-serif font-bold text-[var(--color-text-main)] text-right pr-8">Coins 🪙</th>
              </tr>
            </thead>
            <tbody>
              {tableStudents.map((student, index) => {
                const isCurrentUser = student.isCurrentUser;
                const rowBg = isCurrentUser 
                    ? 'bg-[#ede9ff] border-l-4 border-l-[var(--color-brand-accent)]' 
                    : (index % 2 === 0 ? 'bg-white border-l-4 border-l-transparent' : 'bg-[#f8f9ff] border-l-4 border-l-transparent');

                return (
                  <tr 
                    key={`${student.name}-${student.rank}`} 
                    className={`border-b border-[var(--color-brand-border)] last:border-0 hover:bg-[#f1f5ff] transition-colors ${rowBg}`}
                  >
                    <td className="p-4 pl-8 font-bold text-lg text-[var(--color-text-sub)]"># {student.rank}</td>
                    <td className="p-4 font-bold text-[var(--color-text-main)] flex items-center gap-3">
                      {student.name}
                      {isCurrentUser && (
                        <span className="text-xs font-bold bg-[var(--color-brand-accent)] text-white px-2 py-1 rounded-md shadow-sm">
                          YOU
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-[var(--color-text-sub)]">{student.dept}</td>
                    <td className="p-4 font-bold text-[var(--color-brand-orange)] text-right">{student.streak}</td>
                    <td className="p-4 font-bold text-[var(--color-brand-gold)] text-right pr-8">{student.coins}</td>
                  </tr>
                );
              })}
              
              {tableStudents.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-[var(--color-text-sub)]">
                    No records found for this department.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
