import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Globe, ArrowRight, Layers, Cpu, Code } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="bg-[#fcfcfc] min-h-screen">
            <section className="container mx-auto px-6 pt-24 pb-32 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8 shadow-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">Enterprise Protocol active</span>
                    </div>

                    <h1 className="text-7xl md:text-8xl font-black tracking-tighter text-slate-900 mb-8 leading-[0.9]">
                        Design. Build. <br /> <span className="text-blue-600">Deploy elite.</span>
                    </h1>

                    <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
                        DevForge is the premier marketplace for top 1% developers.
                        Integrated with <span className="text-slate-900 font-bold underline decoration-blue-500/30">Gemini AI</span> and <span className="text-slate-900 font-bold underline decoration-blue-500/30">Blockchain Escrow</span>.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <Link to="/gigs" className="group px-10 py-5 bg-slate-900 text-white rounded-2xl font-black text-lg shadow-2xl shadow-slate-300 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3">
                            Browse Gigs <ArrowRight className="group-hover:translate-x-1.5 transition-transform" />
                        </Link>
                        <Link to="/register" className="px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-2xl font-black text-lg hover:bg-slate-50 transition-all">
                            Join Network
                        </Link>
                    </div>
                </motion.div>
            </section>

            <section className="container mx-auto px-6 py-32 border-t border-slate-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {[
                        { icon: <Cpu className="text-blue-600" />, title: "Gemini Analysis", desc: "Automated elite code reviews with Google Gemini Pro integration." },
                        { icon: <Shield className="text-blue-600" />, title: "Escrow Protocol", desc: "Milestone-based payments secured by Ethereum smart contracts." },
                        { icon: <Code className="text-blue-600" />, title: "Collab Rooms", desc: "Real-time pair programming with multi-cursor Monaco editor." },
                    ].map((feature, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="p-10 rounded-3xl bg-white border border-slate-200/60 shadow-sm hover:shadow-xl hover:shadow-slate-200/40 transition-all group"
                        >
                            <div className="h-14 w-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-black text-slate-900 mb-4 tracking-tight uppercase">{feature.title}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed text-sm">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
