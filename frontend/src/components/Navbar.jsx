import React from 'react';
import { motion } from 'framer-motion';
import { Layers, User, Briefcase, Zap, LogIn, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const user = localStorage.getItem('user');

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-50">
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group transition-transform hover:scale-[1.01]">
                    <div className="bg-blue-600 p-1.5 rounded-lg shadow-sm group-hover:shadow-blue-200 transition-all">
                        <Layers size={18} className="text-white" />
                    </div>
                    <span className="text-lg font-black bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent tracking-tighter uppercase">
                        DevForge
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                    <Link to="/" className="hover:text-blue-600 transition-colors cursor-pointer">Network</Link>
                    <Link to="/gigs" className="hover:text-blue-600 transition-colors cursor-pointer">Gigs</Link>
                    <Link to="/collab" className="hover:text-blue-600 transition-colors cursor-pointer">Collab</Link>
                    <Link to="/ai-review" className="hover:text-blue-600 transition-colors cursor-pointer">AI Review</Link>
                </div>

                <div className="flex items-center gap-4">
                    {!user ? (
                        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/50">
                            <Link to="/login" className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:text-blue-600 transition-colors">
                                Login
                            </Link>
                            <Link to="/register" className="px-4 py-1.5 bg-white text-[10px] font-bold uppercase tracking-widest text-blue-600 rounded-lg shadow-sm border border-slate-200/50 hover:border-blue-200 transition-all">
                                Register
                            </Link>
                        </div>
                    ) : (
                        <Link to="/profile" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors mr-2">
                            {JSON.parse(user).name}
                        </Link>
                    )}

                    <Link to="/profile" className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 hover:border-blue-200 transition-all group overflow-hidden">
                        <User size={18} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
