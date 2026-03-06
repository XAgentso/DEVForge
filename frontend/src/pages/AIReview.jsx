import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Terminal, Code, Cpu, ShieldCheck, Activity, BarChart3, ScanEye } from 'lucide-react';
import axios from 'axios';
import MonacoEditor from '../components/MonacoEditor';

const API_BASE = "http://localhost:5000/api";

const AIReview = () => {
    const [code, setCode] = useState(`// Paste code for elite Gemini analysis\n\nfunction processPayment(amount) {\n  if (amount > 0) {\n    return true;\n  }\n  return false;\n}`);
    const [aiFeedback, setAiFeedback] = useState("Awaiting Code Input...");
    const [loading, setLoading] = useState(false);

    const runAiReview = async () => {
        try {
            setLoading(true);
            setAiFeedback("Analyzing with Gemini Pro engine...");
            const res = await axios.post(`${API_BASE}/ai/review`, { code });
            setAiFeedback(res.data.feedback);
        } catch (err) {
            setAiFeedback(err.response?.data?.feedback || "Error connecting to AI service.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-6 py-12">
            <header className="mb-16">
                <div className="flex items-center gap-2 mb-4">
                    <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Gen-AI Protocol v4</span>
                </div>
                <h1 className="text-6xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9] mb-4">
                    AI Code <br /><span className="text-blue-600">Reviewer.</span>
                </h1>
                <p className="text-slate-500 font-medium max-w-xl text-sm leading-relaxed">Google Gemini-powered elite code analysis for enterprise applications. Get professional feedback on performance, security, and scalability instantly.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-8 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] flex items-center gap-2">
                            <ScanEye size={14} className="text-blue-500" /> Review Pad
                        </h3>
                        <div className="flex gap-1.5">
                            <div className="h-2 w-2 rounded-full bg-slate-100"></div>
                            <div className="h-2 w-2 rounded-full bg-slate-100"></div>
                            <div className="h-2 w-2 rounded-full bg-slate-100"></div>
                        </div>
                    </div>
                    <div className="h-[550px] border border-slate-200/60 rounded-[32px] overflow-hidden shadow-2xl shadow-slate-200/40 bg-white">
                        <MonacoEditor code={code} onChange={setCode} />
                    </div>
                    <button
                        onClick={runAiReview}
                        disabled={loading}
                        className={`w-full py-5 rounded-[24px] font-black text-lg shadow-xl shadow-blue-500/20 transition-all border flex items-center justify-center gap-3 ${loading ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed' : 'bg-blue-600 border-blue-500 text-white hover:bg-blue-700 hover:scale-[1.01] active:scale-[0.99]'}`}
                    >
                        <Zap className={loading ? 'animate-pulse' : ''} size={20} /> {loading ? 'Analyzing Code...' : 'Execute Professional Review'}
                    </button>
                </div>

                <div className="lg:col-span-4 space-y-8">
                    <div className="p-8 bg-blue-50/50 border border-blue-100/50 rounded-[32px] shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Cpu size={80} />
                        </div>
                        <h3 className="text-[10px] font-black uppercase text-blue-400 mb-8 tracking-[0.2em] flex items-center gap-2 relative z-10">
                            <ShieldCheck size={16} className="text-blue-500" /> Gemini Intelligence
                        </h3>
                        <p className="text-slate-600 leading-relaxed italic text-sm font-medium relative z-10">
                            "{aiFeedback}"
                        </p>
                    </div>

                    <div className="p-10 bg-white border border-slate-200/60 rounded-[32px] shadow-sm">
                        <h4 className="text-[10px] font-black uppercase text-slate-400 mb-10 tracking-[0.2em] flex items-center gap-2">
                            <BarChart3 size={16} /> Metrics Analyzer
                        </h4>
                        <div className="space-y-10">
                            {[
                                { label: "Performance Index", value: "92%", color: "bg-blue-600" },
                                { label: "Security Score", value: "88%", color: "bg-blue-600" },
                                { label: "Scalability Rating", value: "95%", color: "bg-blue-600" },
                            ].map((metric, i) => (
                                <div key={i} className="space-y-3">
                                    <div className="flex justify-between items-end">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{metric.label}</span>
                                        <span className="text-sm font-black text-slate-900">{metric.value}</span>
                                    </div>
                                    <div className="h-1.5 bg-slate-50 rounded-full overflow-hidden border border-slate-100/50">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: metric.value }}
                                            className={`h-full ${metric.color} rounded-full`}
                                        ></motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="p-8 bg-slate-900 rounded-[32px] text-white shadow-2xl shadow-slate-300">
                        <div className="flex items-center gap-2 mb-4">
                            <Activity size={16} className="text-blue-400" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-blue-200">System Pulse</span>
                        </div>
                        <p className="text-[11px] font-medium text-slate-300 leading-relaxed uppercase tracking-tighter">
                            Gemini Pro Engine connected via secure API endpoint. Latency: 242ms. Stability: 100%.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIReview;
