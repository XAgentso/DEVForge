import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GigCard from '../components/GigCard';
import { Briefcase, Search, Filter, SlidersHorizontal, Sparkles } from 'lucide-react';

const API_BASE = "http://localhost:5000/api";

const Gigs = () => {
    const [gigs, setGigs] = useState([]);
    const [isMatching, setIsMatching] = useState(false);

    useEffect(() => {
        const fetchGigs = async () => {
            try {
                const res = await axios.get(`${API_BASE}/gigs`);
                setGigs(res.data.length > 0 ? res.data : [
                    { title: "Solana Marketplace Smart Contract", budget: 2500, description: "Rust developer needed for high-frequency trading protocol.", skillsRequired: ["Rust", "Web3"], bids: [] },
                    { title: "Next.js 14 Dashboard Refactor", budget: 1200, description: "Migrate our legacy dashboard to the latest Next.js 14 server components.", skillsRequired: ["Next.js", "TypeScript"], bids: [] },
                    { title: "Gemini AI Integration for CRM", budget: 3500, description: "Implement automated summarizing features using Google Gemini Pro.", skillsRequired: ["Python", "Gen AI"], bids: [] },
                ]);
            } catch (err) {
                setGigs([
                    { title: "Solana Marketplace Smart Contract", budget: 2500, description: "Rust developer needed.", skillsRequired: ["Rust", "Web3"], bids: [] },
                ]);
            }
        };
        fetchGigs();
    }, []);

    const handleMatchMe = () => {
        setIsMatching(true);
        setTimeout(() => {
            const sorted = [...gigs].sort((a, b) => {
                // Mock logic: Sort items with Next.js or Gen AI higher
                const aMatch = a.skillsRequired.includes("Next.js") || a.skillsRequired.includes("Gen AI") ? 1 : 0;
                const bMatch = b.skillsRequired.includes("Next.js") || b.skillsRequired.includes("Gen AI") ? 1 : 0;
                return bMatch - aMatch;
            });
            setGigs(sorted);
            setIsMatching(false);
            alert("✨ DevForge AI Match Complete!\n\nWe scanned your profile and reordered the board. Your top matches are now listed first.");
        }, 1500);
    };

    return (
        <div className="container mx-auto px-6 py-12">
            <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Marketplace protocol</span>
                    </div>
                    <h1 className="text-6xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">
                        Professional <br /><span className="text-blue-600">Opportunities.</span>
                    </h1>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={16} />
                        <input
                            type="text"
                            placeholder="Find technologies..."
                            className="bg-white border border-slate-200 rounded-2xl pl-12 pr-6 py-4 w-72 focus:outline-none focus:border-blue-500/50 focus:shadow-lg focus:shadow-blue-500/5 transition-all text-sm font-medium shadow-sm"
                        />
                    </div>
                    <button className="p-4 bg-white border border-slate-200 rounded-2xl hover:border-blue-500/30 transition-all hover:shadow-lg hover:shadow-blue-500/5 shadow-sm group">
                        <SlidersHorizontal size={20} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
                    </button>
                    <button
                        onClick={handleMatchMe}
                        disabled={isMatching}
                        className="px-6 py-4 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 disabled:opacity-75"
                    >
                        <Sparkles size={14} className={`text-blue-400 ${isMatching ? 'animate-pulse' : ''}`} />
                        {isMatching ? 'Analyzing Profile...' : 'Match Me'}
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {gigs.map((gig, idx) => (
                    <GigCard key={idx} gig={gig} />
                ))}
            </div>
        </div>
    );
};

export default Gigs;
