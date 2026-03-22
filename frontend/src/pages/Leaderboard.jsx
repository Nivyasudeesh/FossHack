import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Trophy, Star, Medal, Crown, TrendingUp } from 'lucide-react';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    fetchLeaders();
  }, []);

  const fetchLeaders = async () => {
    try {
      const response = await api.get('/leaderboard');
      setLeaders(response.data);
    } catch (error) {
      console.error('Failed to fetch leaderboard');
    }
  };

  return (
    <div className="pt-24 px-6 md:px-12 max-w-7xl mx-auto pb-20 animate-in fade-in slide-in-from-top-10 duration-700">
      <header className="mb-12 text-center flex flex-col items-center">
        <Trophy size={64} className="text-yellow-500 mb-6 drop-shadow-[0_0_15px_rgba(234,179,8,0.4)]" />
        <h1 className="text-5xl font-black text-white mb-4 italic uppercase tracking-wider bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">Global Hall of Fame</h1>
        <p className="text-slate-400 text-lg max-w-xl">The top 10 developers pushing the boundaries of open-source contribution.</p>
      </header>

      <div className="max-w-4xl mx-auto glass border border-slate-800 rounded-[3rem] overflow-hidden shadow-2xl">
        <div className="grid grid-cols-12 bg-slate-900/50 px-10 py-6 border-b border-slate-800 text-slate-400 font-bold uppercase text-xs tracking-widest">
           <div className="col-span-2">Rank</div>
           <div className="col-span-6">Developer</div>
           <div className="col-span-3 text-right pr-4">Points</div>
           <div className="col-span-1"></div>
        </div>

        <div className="divide-y divide-slate-800/40">
           {leaders.map((l, index) => {
             const isTop3 = index < 3;
             const Icon = index === 0 ? Crown : index === 1 ? Medal : index === 2 ? Star : null;
             const colorClass = index === 0 ? 'text-yellow-400' : index === 1 ? 'text-slate-300' : index === 2 ? 'text-orange-400' : 'text-slate-500';

             return (
               <div key={index} className={`grid grid-cols-12 px-10 py-8 items-center group hover:bg-white/[0.02] transition-colors duration-300 ${isTop3 ? 'bg-indigo-500/[0.02]' : ''}`}>
                 <div className="col-span-2 flex items-center gap-4">
                    <span className={`text-2xl font-black ${colorClass}`}>#{index + 1}</span>
                    {Icon && <Icon className={colorClass} size={20} />}
                 </div>
                 <div className="col-span-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center font-bold text-white uppercase text-xl border-2 border-slate-700 group-hover:border-indigo-500/50 transition-colors">
                       {l.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">{l.name}</h4>
                      <div className="flex items-center gap-2 text-slate-500 text-xs mt-1">
                         <div className="flex items-center gap-1 group-hover:text-green-500 transition-colors">
                           <TrendingUp size={12} /> Trending
                         </div> • Level {Math.floor(l.points / 10) + 1}
                      </div>
                    </div>
                 </div>
                 <div className="col-span-3 text-right pr-4 flex flex-col justify-center items-end">
                    <span className="text-3xl font-black text-white group-hover:scale-110 transition-transform">{l.points}</span>
                    <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase mt-1">Points</span>
                 </div>
                 <div className="col-span-1 flex justify-end">
                    <button className="p-3 text-slate-600 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-2xl transition-all opacity-0 group-hover:opacity-100">
                       Profile
                    </button>
                 </div>
               </div>
             );
           })}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
