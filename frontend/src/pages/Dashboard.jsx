import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Target, Trophy, Star, History, LayoutGrid, Github } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [stats, setStats] = useState({ 
    name: '', 
    total_points: 0, 
    missions_completed: 0, 
    missions_pending: 0, 
    completed_missions_list: [] 
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/dashboard');
        setStats(response.data);
      } catch (error) {
        console.error('Failed to fetch stats');
      }
    };
    fetchStats();
  }, []);

  const { user } = useAuth();

  return (
    <div className="pt-24 px-6 md:px-12 max-w-7xl mx-auto space-y-10 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black text-white">Hello, <span className="text-indigo-400 italic">{stats.name || user?.name || 'Developer'}</span> 👋</h1>
          <p className="text-slate-400 mt-1">Ready to solve some open-source issues today?</p>
        </div>
        <div className="flex bg-slate-900 border border-slate-800 p-2 rounded-2xl">
          <button className="px-6 py-2 bg-indigo-600 rounded-xl text-white font-semibold">Overview</button>
          <button className="px-6 py-2 text-slate-400 hover:text-white transition-colors">Contributions</button>
        </div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass ring-1 ring-slate-800 rounded-3xl p-8 flex flex-col justify-between group overflow-hidden relative border border-slate-800">
          <div className="absolute top-0 right-0 p-8 text-indigo-500/10 group-hover:text-indigo-500/20 transition-all group-hover:scale-150">
             <Trophy size={120} />
          </div>
          <div className="z-10">
            <Trophy className="text-indigo-400 mb-6 bg-indigo-400/10 p-3 rounded-2xl" size={48} />
            <h3 className="text-slate-400 font-medium">Total Points</h3>
            <p className="text-5xl font-black text-white mt-1">{stats.total_points}</p>
          </div>
        </div>

        <div className="glass ring-1 ring-slate-800 rounded-3xl p-8 flex flex-col justify-between group overflow-hidden relative border border-slate-800">
           <div className="absolute top-0 right-0 p-8 text-green-500/10 group-hover:text-green-500/20 transition-all group-hover:scale-150">
             <Star size={120} />
          </div>
          <div className="z-10">
            <Star className="text-green-400 mb-6 bg-green-400/10 p-3 rounded-2xl" size={48} />
            <h3 className="text-slate-400 font-medium tracking-wider uppercase text-xs mb-1">Current Rank</h3>
            <p className="text-4xl font-black text-white italic uppercase tracking-tighter bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">Senior</p>
          </div>
        </div>

        <div className="glass ring-1 ring-slate-800 rounded-3xl p-8 flex flex-col justify-between group overflow-hidden relative border border-slate-800">
           <div className="absolute top-0 right-0 p-8 text-blue-500/10 group-hover:text-blue-500/20 transition-all group-hover:scale-150">
             <Star size={120} />
          </div>
          <div className="z-10">
            <Star className="text-blue-400 mb-6 bg-blue-400/10 p-3 rounded-2xl" size={48} />
            <h3 className="text-slate-400 font-medium tracking-wider uppercase text-xs mb-1">Missions Completed</h3>
            <p className="text-5xl font-black text-white mt-1">{stats.missions_completed}</p>
          </div>
        </div>

        <div className="glass ring-1 ring-slate-800 rounded-3xl p-8 flex flex-col justify-between group overflow-hidden relative border border-slate-800">
           <div className="absolute top-0 right-0 p-8 text-orange-500/10 group-hover:text-orange-500/20 transition-all group-hover:scale-150">
             <Target size={120} />
          </div>
          <div className="z-10">
            <Target className="text-orange-400 mb-6 bg-orange-400/10 p-3 rounded-2xl" size={48} />
            <h3 className="text-slate-400 font-medium tracking-wider uppercase text-xs mb-1">Pending Challenges</h3>
            <p className="text-5xl font-black text-white mt-1">{stats.missions_pending}</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 overflow-hidden relative">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-3">
                  <Github size={24} className="text-slate-400"/> My Completed Missions
                </h2>
                <button className="text-sm text-indigo-400 font-semibold hover:text-indigo-300">View All</button>
             </div>
              <div className="space-y-4">
                {stats.completed_missions_list?.length > 0 ? (
                  stats.completed_missions_list.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-5 bg-slate-950/50 border border-white/5 rounded-2xl hover:border-indigo-500/30 transition-all cursor-pointer group hover:bg-slate-900/50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500 font-bold border border-green-500/10">✓</div>
                      <div>
                        <h4 className="font-bold text-white group-hover:text-indigo-400 transition-colors">{item.title}</h4>
                        <p className="text-xs text-slate-500 font-medium">Earned {item.points} Points</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 text-[10px] font-black rounded-lg uppercase tracking-widest">
                      COMPLETED
                    </span>
                  </div>
                ))
                ) : (
                  <div className="text-center py-10 text-slate-500 border-2 border-dashed border-slate-800 rounded-3xl">
                     No missions completed yet. Start your first mission!
                  </div>
                )}
             </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <History size={24} className="text-slate-400"/> Activity
            </h2>
            <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
                {stats.completed_missions_list?.length > 0 ? (
                  stats.completed_missions_list.slice(0, 5).map((item, i) => (
                    <div key={i} className="flex gap-4 relative pl-8">
                      <div className="absolute left-1 top-1.5 w-4 h-4 rounded-full border-4 border-slate-950 bg-indigo-500"></div>
                      <div>
                        <p className="text-sm text-white font-medium">Completed "{item.title}"</p>
                        <p className="text-xs text-indigo-400 font-semibold mt-0.5">+{item.points} XP earned</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="pl-8 text-slate-600 text-sm italic">
                    No activity yet. Complete your first mission!
                  </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
