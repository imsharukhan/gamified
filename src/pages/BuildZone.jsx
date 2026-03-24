import { useState } from 'react';

const PROJECTS = [
  {
    id: 1,
    title: "Student Attendance Tracker",
    desc: "Build a web app to track daily attendance department-wise for our college",
    difficulty: "Medium",
    difficultyColor: "bg-yellow-100 text-yellow-700 border-yellow-200",
    reward: "🎒 Swag Bag — bag + bottle + stickers",
    status: "Open"
  },
  {
    id: 2,
    title: "Campus Lost & Found App",
    desc: "Platform where students post and find lost items on campus",
    difficulty: "Easy",
    difficultyColor: "bg-green-100 text-green-700 border-green-200",
    reward: "👕 College Quest T-Shirt",
    status: "Open"
  },
  {
    id: 3,
    title: "Department Event Manager",
    desc: "Event listing and registration system for all college departments",
    difficulty: "Hard",
    difficultyColor: "bg-red-100 text-red-700 border-red-200",
    reward: "🏆 Premium Swag Box + Certificate",
    status: "Open"
  }
];

export default function BuildZone() {
  const [submissions, setSubmissions] = useState({});

  const handleSubmit = (id, link) => {
    if (!link.includes("github.com")) {
      alert("Please provide a valid GitHub link.");
      return;
    }
    
    // Start tracker flow
    setSubmissions(prev => ({
      ...prev,
      [id]: { step: 1, link }
    }));

    // Step 2
    setTimeout(() => {
      setSubmissions(prev => ({ ...prev, [id]: { ...prev[id], step: 2 } }));
    }, 1000);

    // Step 3
    setTimeout(() => {
      setSubmissions(prev => ({ ...prev, [id]: { ...prev[id], step: 3 } }));
    }, 2000);

    // Step 4
    setTimeout(() => {
      setSubmissions(prev => ({ ...prev, [id]: { ...prev[id], step: 4 } }));
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20 animate-in fade-in duration-500">
      <div className="border-b border-[var(--color-brand-border)] pb-6 mb-8">
        <h1 className="text-3xl font-serif font-bold text-[var(--color-brand-accent)]">🛠️ Build Zone</h1>
        <p className="text-[var(--color-text-sub)] mt-2 text-lg">Solve real college problems. Win real swags.</p>
      </div>

      <div className="space-y-6">
        {PROJECTS.map((proj) => {
          const sub = submissions[proj.id];
          
          return (
            <div key={proj.id} className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8 items-start hover:bg-[#f1f5ff] transition-colors">
              
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-bold text-[var(--color-text-main)]">{proj.title}</h2>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full border border-green-200 uppercase tracking-widest">
                    {proj.status}
                  </span>
                </div>
                
                <p className="text-[var(--color-text-sub)] text-lg">{proj.desc}</p>
                
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className={`px-4 py-1.5 rounded-lg border text-sm font-bold flex items-center gap-2 ${proj.difficultyColor}`}>
                     Difficulty: {proj.difficulty}
                  </div>
                  <div className="px-4 py-1.5 rounded-lg border border-[var(--color-brand-accent)] bg-[#f1f5ff] text-[var(--color-brand-accent)] text-sm font-bold flex items-center gap-2">
                    {proj.reward}
                  </div>
                </div>
              </div>

              <div className="w-full md:w-80 bg-[#f8f9ff] border border-[var(--color-brand-border)] rounded-xl p-6 shrink-0 shadow-sm">
                {!sub ? (
                  <form 
                    className="flex flex-col gap-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const link = e.target.github.value;
                      handleSubmit(proj.id, link);
                    }}
                  >
                    <label className="text-sm font-bold text-[var(--color-text-sub)] uppercase tracking-wider">Submit Solution</label>
                    <input 
                      name="github"
                      required
                      type="url" 
                      placeholder="Paste your GitHub repo link" 
                      className="bg-white border text-[var(--color-text-main)] border-[var(--color-brand-border)] rounded-lg p-3 w-full outline-none focus:border-[var(--color-brand-accent)] focus:ring-1 focus:ring-[var(--color-brand-accent)] transition-all shadow-sm"
                    />
                    <button type="submit" className="bg-[var(--color-brand-accent)] hover:bg-[#5b52ee] text-white font-bold py-3 px-4 rounded-lg w-full transition-transform transform active:scale-95 shadow-md">
                      Submit Project
                    </button>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <h4 className="font-bold border-b border-[var(--color-brand-border)] pb-2 mb-4 text-center text-[var(--color-text-main)]">Status Tracker</h4>
                    <div className="flex flex-col gap-3 relative">
                      <div className="absolute left-[11px] top-4 bottom-4 w-0.5 bg-gray-300"></div>
                      
                      <div className={`flex items-center gap-4 relative z-10 transition-opacity duration-300 ${sub.step >= 1 ? 'opacity-100' : 'opacity-0'}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs shadow-sm ${sub.step >= 1 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'}`}>✅</div>
                        <span className={`font-bold ${sub.step >= 1 ? 'text-[var(--color-text-main)]' : 'text-[var(--color-text-sub)]'}`}>Submitted</span>
                      </div>
                      
                      <div className={`flex items-center gap-4 relative z-10 transition-opacity duration-300 ${sub.step >= 2 ? 'opacity-100' : 'opacity-0'}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs shadow-sm ${sub.step >= 2 ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-400'}`}>🔄</div>
                        <span className={`font-bold ${sub.step >= 2 ? 'text-[var(--color-text-main)]' : 'text-[var(--color-text-sub)]'}`}>Under Review</span>
                      </div>
                      
                      <div className={`flex items-center gap-4 relative z-10 transition-opacity duration-300 ${sub.step >= 3 ? 'opacity-100' : 'opacity-0'}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs shadow-sm ${sub.step >= 3 ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-400'}`}>🔍</div>
                        <span className={`font-bold ${sub.step >= 3 ? 'text-[var(--color-text-main)]' : 'text-[var(--color-text-sub)]'}`}>Being Analysed</span>
                      </div>
                      
                      <div className={`flex items-center gap-4 relative z-10 transition-opacity duration-300 ${sub.step >= 4 ? 'opacity-100' : 'opacity-0'}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs shadow-sm ${sub.step >= 4 ? 'bg-[var(--color-brand-gold)] text-white' : 'bg-gray-200 text-gray-400'}`}>🏆</div>
                        <span className={`font-bold ${sub.step >= 4 ? 'text-[var(--color-text-main)]' : 'text-[var(--color-text-sub)]'}`}>Best Gets Swag!</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
