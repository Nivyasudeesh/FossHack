import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, Trophy, Target, Settings, User } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-gray-800 px-6 py-4 flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent">
                PRacticeHub
            </Link>

            <div className="flex gap-8 items-center">
                {user ? (
                    <>
                        <Link to="/dashboard" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                            <LayoutDashboard size={20} /> Dashboard
                        </Link>
                        <Link to="/missions" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                            <Target size={20} /> Missions
                        </Link>
                        <Link to="/leaderboard" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                            <Trophy size={20} /> Leaderboard
                        </Link>
                        {user.role === 'admin' && (
                            <Link to="/admin" className="flex items-center gap-2 text-gray-300 hover:text-indigo-400 transition-colors">
                                <Settings size={20} /> Admin
                            </Link>
                        )}
                        <div className="flex items-center gap-4 border-l border-gray-700 pl-8 ml-4">
                            <div className="flex items-center gap-2 text-sm">
                                <User size={16} className="text-blue-400" />
                                <span className="font-medium">{user.name}</span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2 text-gray-400 hover:text-red-400 transition-colors cursor-pointer"
                            >
                                <LogOut size={20} />
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="text-gray-300 hover:text-white">Login</Link>
                        <Link to="/register" className="bg-indigo-600 px-5 py-2 rounded-lg font-medium text-white hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/20">
                            Register
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
