import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { CheckCircle, Clock, Star, Target, Github, Terminal, Coffee, Zap, Lock } from 'lucide-react';

const Missions = () => {
  const [missions, setMissions] = useState([]);
  const [completedIds, setCompletedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(null);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [missionsRes, dashRes] = await Promise.all([
        api.get('/missions'),
        api.get('/dashboard'),
      ]);
      setMissions(missionsRes.data);
      const ids = new Set(
        (dashRes.data.completed_missions_list || []).map((m) => m.title)
      );
      setCompletedIds(ids);
    } catch (error) {
      console.error('Failed to fetch missions');
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (mission) => {
    if (completedIds.has(mission.title)) return;
    setCompleting(mission.id);
    try {
      await api.post('/complete-mission', { mission_id: mission.id });
      setCompletedIds((prev) => new Set([...prev, mission.title]));
    } catch (error) {
      alert(error.response?.data?.msg || 'Failed to complete mission');
    } finally {
      setCompleting(null);
    }
  };

  const icons = [Terminal, Github, Coffee, Target, Zap, Star];
  const colors = [
    { icon: 'text-indigo-400', bg: 'bg-indigo-400/10', glow: 'group-hover:bg-indigo-600' },
    { icon: 'text-purple-400', bg: 'bg-purple-400/10', glow: 'group-hover:bg-purple-600' },
    { icon: 'text-cyan-400',   bg: 'bg-cyan-400/10',   glow: 'group-hover:bg-cyan-600'   },
    { icon: 'text-pink-400',   bg: 'bg-pink-400/10',   glow: 'group-hover:bg-pink-600'   },
    { icon: 'text-green-400',  bg: 'bg-green-400/10',  glow: 'group-hover:bg-green-600'  },
    { icon: 'text-amber-400',  bg: 'bg-amber-400/10',  glow: 'group-hover:bg-amber-600'  },
  ];

  return (
    <div className="pt-24 px-6 md:px-12 max-w-7xl mx-auto pb-20 animate-in slide-in-from-right-10 duration-700">
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
            <Target className="text-indigo-400" size={24} />
          </div>
          <h1 className="text-5xl font-black text-white">Missions</h1>
        </div>
        <p className="text-slate-400 max-w-2xl text-lg">
          Pick a challenge, complete it, and earn XP to climb the leaderboard.
        </p>
        <div className="mt-6 flex items-center gap-4">
          <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-sm text-slate-400 font-medium">
            <span className="text-indigo-400 font-bold">{missions.length}</span> Total Missions
          </div>
          <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-sm text-slate-400 font-medium">
            <span className="text-green-400 font-bold">{completedIds.size}</span> Completed
          </div>
          <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-sm text-slate-400 font-medium">
            <span className="text-orange-400 font-bold">{missions.length - completedIds.size}</span> Remaining
          </div>
        </div>
      </header>

      {loading ? (
        <div className="flex flex-col justify-center items-center h-64 gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
          <p className="text-slate-500">Loading missions...</p>
        </div>
      ) : missions.length === 0 ? (
        <div className="text-center py-24 border-2 border-dashed border-slate-800 rounded-3xl">
          <Target size={48} className="text-slate-700 mx-auto mb-4" />
          <h3 className="text-white font-bold text-xl mb-2">No missions yet</h3>
          <p className="text-slate-500">Ask an Admin to add some missions to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {missions.map((m, idx) => {
            const Icon = icons[idx % icons.length];
            const color = colors[idx % colors.length];
            const isDone = completedIds.has(m.title);
            const isProcessing = completing === m.id;

            return (
              <div
                key={m.id}
                className={`group relative glass border rounded-[2.5rem] p-8 transition-all duration-300 flex flex-col
                  ${isDone
                    ? 'border-green-500/30 bg-green-500/5'
                    : 'border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900/40'
                  }`}
              >
                {/* Completed Badge */}
                {isDone && (
                  <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full">
                    <CheckCircle size={14} className="text-green-400" />
                    <span className="text-green-400 text-xs font-bold uppercase tracking-wider">Done</span>
                  </div>
                )}

                {/* Icon + XP */}
                <div className="flex justify-between items-start mb-8">
                  <div className={`p-4 ${isDone ? 'bg-green-500/10' : color.bg} rounded-2xl ${isDone ? '' : color.glow} group-hover:text-white transition-colors duration-300 ${isDone ? 'text-green-400' : color.icon}`}>
                    {isDone ? <CheckCircle size={32} /> : <Icon size={32} />}
                  </div>
                  {!isDone && (
                    <div className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 rounded-full border border-indigo-500/20">
                      <Star size={14} className="text-indigo-400 fill-indigo-400/20" />
                      <span className="text-indigo-400 font-bold text-sm">+{m.points} XP</span>
                    </div>
                  )}
                  {isDone && (
                    <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 rounded-full border border-green-500/20">
                      <Star size={14} className="text-green-400 fill-green-400/20" />
                      <span className="text-green-400 font-bold text-sm">+{m.points} XP</span>
                    </div>
                  )}
                </div>

                {/* Title & Description */}
                <h3 className={`text-2xl font-bold mb-3 transition-colors ${isDone ? 'text-slate-400' : 'text-white group-hover:text-indigo-400'}`}>
                  {m.title}
                </h3>
                <p className="text-slate-400 leading-relaxed mb-8 line-clamp-3 flex-1">
                  {m.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-6 mb-8 text-slate-500 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <Clock size={14} /> ~2h effort
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-green-500" /> Medium
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => handleComplete(m)}
                  disabled={isDone || isProcessing}
                  className={`w-full py-4 font-bold rounded-2xl transition-all duration-300 flex items-center justify-center gap-2
                    ${isDone
                      ? 'bg-green-500/10 text-green-400 cursor-not-allowed border border-green-500/20'
                      : isProcessing
                      ? 'bg-indigo-600/60 text-white cursor-wait'
                      : 'bg-slate-800 hover:bg-indigo-600 text-white hover:shadow-lg hover:shadow-indigo-500/25'
                    }`}
                >
                  {isDone ? (
                    <><CheckCircle size={18} /> Mission Complete</>
                  ) : isProcessing ? (
                    <><div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div> Completing...</>
                  ) : (
                    <>Start Mission</>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Missions;
