import React, { useEffect, useState } from 'react';
import { User, Briefcase, Mail, MapPin, Code, Star, ExternalLink, Settings, ShieldCheck, LogOut, Github } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    const [showGithubInput, setShowGithubInput] = useState(false);
    const [githubUsername, setGithubUsername] = useState('');
    const [isSyncing, setIsSyncing] = useState(false);
    const [githubProfile, setGithubProfile] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        const storedGithub = localStorage.getItem('devforge_github');
        if (storedGithub) {
            setGithubProfile(JSON.parse(storedGithub));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('devforge_github');
        navigate('/login');
    };

    if (!user) {
        return (
            <div className="container mx-auto px-6 py-24 text-center">
                <h2 className="text-2xl font-black text-slate-800 mb-4 uppercase tracking-tight">Access Restricted.</h2>
                <p className="text-slate-500 mb-8 font-medium">Please log in to view your professional workspace.</p>
                <button
                    onClick={() => navigate('/login')}
                    className="px-8 py-3 bg-blue-600 text-white font-black rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all"
                >
                    Return to Login
                </button>
            </div>
        );
    }

    const handleDocsOpen = () => {
        setShowGithubInput(true);
    };

    const handleGithubSync = async () => {
        if (!githubUsername.trim()) return;
        setIsSyncing(true);
        try {
            const res = await axios.get(`https://api.github.com/users/${githubUsername.trim()}`);
            const data = {
                username: res.data.login,
                repos: res.data.public_repos,
                followers: res.data.followers,
                url: res.data.html_url
            };
            setGithubProfile(data);
            localStorage.setItem('devforge_github', JSON.stringify(data));
            setShowGithubInput(false);
        } catch (err) {
            alert("Could not locate that GitHub Profile. Please check the spelling and try again.");
        } finally {
            setIsSyncing(false);
            setGithubUsername('');
        }
    };

    return (
        <div className="container mx-auto px-6 py-12">
            <header className="mb-12 flex flex-col md:flex-row items-center gap-10">
                <div className="relative">
                    <div className="h-40 w-40 rounded-[2.5rem] bg-slate-100 p-1 border border-slate-200 shadow-sm overflow-hidden">
                        <div className="w-full h-full rounded-[2.2rem] bg-white flex items-center justify-center">
                            <User size={64} className="text-slate-200" />
                        </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 h-10 w-10 bg-blue-600 rounded-2xl border-4 border-[#fcfcfc] flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                        <ShieldCheck size={18} />
                    </div>
                </div>

                <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h1 className="text-5xl font-black mb-1 text-slate-900 tracking-tight">{user.name}.</h1>
                            <div className="flex items-center gap-4 text-slate-500 text-sm font-bold uppercase tracking-tighter">
                                <span className="flex items-center gap-1.5"><MapPin size={14} className="text-blue-500" /> Remote Workspace</span>
                                <span className="flex items-center gap-1.5"><Briefcase size={14} className="text-blue-500" /> {user.role === 'client' ? 'Entity Client' : 'Elite Developer'}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={handleLogout}
                                className="px-6 py-2.5 bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-600 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all border border-slate-200 flex items-center gap-2"
                            >
                                <LogOut size={14} /> Logout
                            </button>
                            <button className="px-4 py-2.5 bg-white border border-slate-200 hover:border-blue-200 rounded-xl transition-all shadow-sm">
                                <Settings size={20} className="text-slate-400" />
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                        {["Verified Account", user.role?.toUpperCase(), "Global Node"].map((tag, idx) => (
                            <span key={idx} className="px-3 py-1 bg-blue-50/50 border border-blue-100/50 rounded-full text-[9px] font-black uppercase text-blue-600 tracking-widest">{tag}</span>
                        ))}
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                <div className="md:col-span-4 space-y-8">
                    <div className="p-8 bg-white border border-slate-200/60 rounded-[32px] shadow-sm">
                        <h3 className="text-[10px] font-black uppercase text-slate-400 mb-8 tracking-[0.2em] flex items-center gap-2">
                            <Star size={14} className="text-yellow-400" /> Workspace Metrics
                        </h3>
                        <div className="space-y-8">
                            <div className="flex justify-between items-end border-b border-slate-50 pb-6">
                                <span className="text-slate-500 text-xs font-bold uppercase tracking-tighter">Verification Index</span>
                                <span className="text-3xl font-black text-slate-900">0.00</span>
                            </div>
                            <div className="flex justify-between items-end border-b border-slate-50 pb-6">
                                <span className="text-slate-500 text-xs font-bold uppercase tracking-tighter">Active Nodes</span>
                                <span className="text-3xl font-black text-slate-900">01</span>
                            </div>
                            <div className="flex justify-between items-end pb-2">
                                <span className="text-slate-500 text-xs font-bold uppercase tracking-tighter">Gig Record</span>
                                <span className="text-3xl font-black text-slate-900">00</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 bg-blue-600 rounded-[32px] shadow-2xl shadow-blue-500/30 text-white">
                        <h3 className="text-[10px] font-black uppercase text-blue-200 mb-8 tracking-[0.2em] flex items-center gap-2">
                            <Code size={16} /> Technical Deck
                        </h3>

                        {githubProfile ? (
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                                        <Github size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-black">{githubProfile.username}</h4>
                                        <a href={githubProfile.url} target="_blank" rel="noopener noreferrer" className="text-[10px] text-blue-200 hover:text-white uppercase tracking-widest font-bold flex items-center gap-1">
                                            View Profile <ExternalLink size={10} />
                                        </a>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-blue-700/50 p-4 rounded-2xl border border-blue-500/30">
                                        <span className="block text-[10px] uppercase tracking-widest text-blue-300 font-bold mb-1">Public Repos</span>
                                        <span className="text-2xl font-black">{githubProfile.repos}</span>
                                    </div>
                                    <div className="bg-blue-700/50 p-4 rounded-2xl border border-blue-500/30">
                                        <span className="block text-[10px] uppercase tracking-widest text-blue-300 font-bold mb-1">Followers</span>
                                        <span className="text-2xl font-black">{githubProfile.followers}</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => { setGithubProfile(null); localStorage.removeItem('devforge_github'); }}
                                    className="text-[10px] text-blue-200 hover:text-white uppercase tracking-widest font-black"
                                >
                                    Disconnect Profile
                                </button>
                            </div>
                        ) : showGithubInput ? (
                            <div className="space-y-4">
                                <p className="text-blue-100 font-medium text-sm leading-relaxed mb-4">
                                    Enter your GitHub username to sync your basic public statistics directly to your profile.
                                </p>
                                <input
                                    type="text"
                                    value={githubUsername}
                                    onChange={(e) => setGithubUsername(e.target.value)}
                                    placeholder="your-github-username"
                                    className="w-full bg-white/10 border border-blue-400/50 rounded-xl px-4 py-3 text-white placeholder:text-blue-300 focus:outline-none focus:border-white focus:bg-white/20 transition-all font-medium text-sm"
                                    autoFocus
                                />
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleGithubSync}
                                        disabled={isSyncing}
                                        className="flex-1 py-3 bg-white text-blue-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-50 transition-colors disabled:opacity-50"
                                    >
                                        {isSyncing ? 'Connecting...' : 'Connect'}
                                    </button>
                                    <button
                                        onClick={() => setShowGithubInput(false)}
                                        className="px-4 py-3 bg-blue-700 text-blue-100 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-800 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <p className="text-blue-100 font-medium text-sm leading-relaxed mb-6">
                                    Initialize your technical profile to start bidding on enterprise-grade development opportunities.
                                </p>
                                <button
                                    onClick={() => setShowGithubInput(true)}
                                    className="w-full py-3 bg-white text-blue-600 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
                                >
                                    <Github size={16} /> Synchronize GitHub
                                </button>
                            </>
                        )}
                    </div>
                </div>

                <div className="md:col-span-8">
                    <div className="p-10 bg-white shadow-xl shadow-slate-200/40 rounded-[40px] border border-slate-200/60 h-full">
                        <div className="flex items-center justify-between mb-10">
                            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Activity <span className="text-blue-600">Feed.</span></h3>
                            <div className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[9px] font-black uppercase text-slate-400 tracking-widest">Live Updates</div>
                        </div>

                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="h-20 w-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-6 border border-slate-100">
                                <Briefcase size={32} className="text-slate-200" />
                            </div>
                            <h4 className="text-lg font-black text-slate-800 uppercase tracking-tight mb-2">No Active Records.</h4>
                            <p className="text-slate-400 text-sm font-medium max-w-xs">Your professional feed is empty. Complete your first gig to generate localized records.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
