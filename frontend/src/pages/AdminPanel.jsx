import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Settings, Plus, Users, LayoutDashboard, Target, Activity, ShieldCheck, Mail, Send } from 'lucide-react';

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [newMission, setNewMission] = useState({ title: '', description: '', points: 0 });
  const [activeTab, setActiveTab] = useState('missions');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/admin/users');
      setUsers(response.data);
    } catch (error) {
       console.error('Failed to fetch users');
    }
  };

  const handleAddMission = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/missions', newMission);
      alert('Mission added successfully!');
      setNewMission({ title: '', description: '', points: 0 });
    } catch (error) {
       alert(error.response?.data?.msg || 'Failed to add mission');
    }
  };

  return (
    <div className="pt-24 px-6 md:px-12 max-w-7xl mx-auto pb-20 animate-in fade-in zoom-in-95 duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-5xl font-black text-white flex items-center gap-6">
            <Settings size={48} className="text-indigo-500 animate-[spin_10s_linear_infinite]" /> Control Hub
          </h1>
          <p className="text-slate-400 mt-2 text-lg">Manage platform content and monitor user activity.</p>
        </div>
        <div className="flex bg-slate-900 border border-slate-800 p-2 rounded-2xl shadow-xl shadow-indigo-500/5">
           <button 
              onClick={() => setActiveTab('missions')}
              className={`px-8 py-3 rounded-xl font-bold flex items-center gap-3 transition-all ${activeTab === 'missions' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'text-slate-500 hover:text-white'}`}
           >
              <Target size={20} /> Missions
           </button>
           <button 
              onClick={() => setActiveTab('users')}
              className={`px-8 py-3 rounded-xl font-bold flex items-center gap-3 transition-all ${activeTab === 'users' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'text-slate-500 hover:text-white'}`}
           >
              <Users size={20} /> Users
           </button>
        </div>
      </header>

      {activeTab === 'missions' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="glass border border-slate-800 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-12 text-indigo-500/5 group-hover:text-indigo-500/10 transition-colors">
               <Plus size={120} />
            </div>
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
               New Mission <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 text-xs rounded-lg uppercase tracking-widest font-black ring-1 ring-indigo-500/20">Drafting</span>
            </h2>
            <form onSubmit={handleAddMission} className="space-y-6">
               <div className="space-y-2">
                 <label className="text-sm font-bold text-slate-500 ml-1">MISSION TITLE</label>
                 <input 
                   type="text" 
                   className="w-full bg-slate-950/50 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 px-6 text-white outline-none transition-all focus:ring-4 focus:ring-indigo-500/10"
                   placeholder="e.g. Optimize Database Caching"
                   value={newMission.title}
                   onChange={e => setNewMission({...newMission, title: e.target.value})}
                   required
                 />
               </div>
               <div className="space-y-2">
                 <label className="text-sm font-bold text-slate-500 ml-1">DESCRIPTION</label>
                 <textarea 
                   rows="4"
                   className="w-full bg-slate-950/50 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 px-6 text-white outline-none transition-all focus:ring-4 focus:ring-indigo-500/10"
                   placeholder="Detailed technical overview of the mission..."
                   value={newMission.description}
                   onChange={e => setNewMission({...newMission, description: e.target.value})}
                   required
                 />
               </div>
               <div className="space-y-2">
                 <label className="text-sm font-bold text-slate-500 ml-1">EXPERIENCE POINTS (XP)</label>
                 <input 
                   type="number" 
                   className="w-full bg-slate-950/50 border border-slate-800 focus:border-indigo-500 rounded-2xl py-4 px-6 text-white outline-none transition-all focus:ring-4 focus:ring-indigo-500/10"
                   value={newMission.points}
                   onChange={e => setNewMission({...newMission, points: parseInt(e.target.value)})}
                   required
                 />
               </div>
               <button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:tracking-[2px] text-white font-black py-5 rounded-2xl shadow-xl hover:shadow-indigo-500/30 transition-all flex items-center justify-center gap-4 uppercase tracking-widest text-sm"
               >
                  Generate Mission <Send size={18} />
               </button>
            </form>
          </div>

          <div className="bg-slate-900/40 border border-white/5 rounded-[3rem] p-10 flex flex-col justify-center items-center text-center">
             <div className="w-24 h-24 bg-indigo-500/10 rounded-full flex items-center justify-center mb-8 border border-white/5">
                <Activity size={40} className="text-indigo-400" />
             </div>
             <h3 className="text-2xl font-bold text-white mb-4 italic uppercase">MISSION PREVIEW</h3>
             <div className="w-full glass border border-slate-800 rounded-3xl p-6 text-left opacity-50 space-y-4">
                <div className="h-4 bg-slate-800 rounded-full w-3/4 animate-pulse"></div>
                <div className="h-4 bg-slate-800 rounded-full w-full animate-pulse"></div>
                <div className="h-4 bg-slate-800 rounded-full w-1/2 animate-pulse"></div>
                <div className="flex gap-4 items-center">
                   <div className="w-12 h-12 bg-slate-800 rounded-xl animate-pulse"></div>
                   <div className="w-24 h-8 bg-slate-800 rounded-full animate-pulse"></div>
                </div>
             </div>
             <p className="text-slate-500 mt-10 text-sm max-w-sm font-medium">Create missions to populate the community hub and keep the simulation challenging.</p>
          </div>
        </div>
      ) : (
        <div className="max-w-5xl mx-auto space-y-6">
           {users.map(u => (
              <div key={u.id} className="glass border border-slate-800/50 rounded-[2rem] p-6 hover:border-white/10 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6 group">
                <div className="flex items-center gap-6">
                   <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-white text-2xl group-hover:scale-110 group-hover:rotate-6 transition-all shadow-inner">
                      {u.name.charAt(0)}
                   </div>
                   <div>
                      <h4 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors uppercase italic">{u.name}</h4>
                      <div className="flex items-center gap-4 text-slate-500 text-sm mt-1">
                         <span className="flex items-center gap-1.5"><Mail size={14} className="text-indigo-500/50" /> {u.email}</span>
                         <span className="flex items-center gap-1.5 px-3 py-0.5 bg-slate-800 rounded-full border border-slate-700 text-[10px] tracking-widest font-black"><ShieldCheck size={12} className="text-green-500" /> {u.role.toUpperCase()}</span>
                      </div>
                   </div>
                </div>
                <div className="flex gap-3">
                   <button className="px-6 py-2 bg-slate-950 border border-slate-800 text-slate-300 text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors uppercase tracking-widest">Logs</button>
                   <button className="px-6 py-2 bg-slate-950 border border-red-500/20 text-red-500 text-xs font-bold rounded-xl hover:bg-red-500 hover:text-white transition-all uppercase tracking-widest">Ban User</button>
                </div>
              </div>
           ))}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
