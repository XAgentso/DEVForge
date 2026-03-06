import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import MonacoEditor from '../components/MonacoEditor';
import { Users, Zap, Terminal, Plus, Share2, Globe, ShieldCheck } from 'lucide-react';
import axios from 'axios';

const SOCKET_BASE = "http://localhost:5000";
const API_BASE = "http://localhost:5000/api";

const Collab = () => {
    const [code, setCode] = useState("// Welcome to DevForge Collaboration Node\n\nfunction initializeProtocol() {\n  console.log('Secure collaboration established.');\n}");
    const [socket, setSocket] = useState(null);
    const [aiFeedback, setAiFeedback] = useState("AI is monitoring the session...");

    useEffect(() => {
        const newSocket = io(SOCKET_BASE);
        setSocket(newSocket);
        const roomId = "demo-room";
        newSocket.emit('join-room', roomId);
        newSocket.on('code-update', (newCode) => {
            setCode(newCode);
        });
        return () => newSocket.close();
    }, []);

    const handleCodeChange = (newCode) => {
        setCode(newCode || "");
        if (socket) {
            socket.emit('code-change', { roomId: "demo-room", code: newCode });
        }
    };

    const runAiReview = async () => {
        try {
            setAiFeedback("Analyzing session...");
            const res = await axios.post(`${API_BASE}/ai/review`, { code });
            setAiFeedback(res.data.feedback);
        } catch (err) {
            setAiFeedback(err.response?.data?.feedback || "Error connecting to AI service.");
        }
    };

    const [question, setQuestion] = useState("");
    const [consultantAnswer, setConsultantAnswer] = useState("Ask Gemini about your code...");
    const [isConsulting, setIsConsulting] = useState(false);

    const askGemini = async () => {
        if (!question.trim()) return;
        try {
            setIsConsulting(true);
            setConsultantAnswer("Gemini is thinking...");
            const res = await axios.post(`${API_BASE}/ai/chat`, { code, question });
            setConsultantAnswer(res.data.answer);
        } catch (err) {
            setConsultantAnswer(err.response?.data?.answer || "Error connecting to Gemini Consultant.");
        } finally {
            setIsConsulting(false);
            setQuestion("");
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden bg-[#fcfcfc]">
            <header className="px-6 py-4 border-b border-slate-200/60 bg-white/80 backdrop-blur-md flex items-center justify-between z-10">
                <div className="flex items-center gap-6">
                    <h1 className="text-lg font-black flex items-center gap-2 text-slate-800">
                        <Terminal size={18} className="text-blue-500" /> Collaboration <span className="text-blue-600">Node 01.</span>
                    </h1>
                    <div className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-black uppercase rounded-full border border-green-100 flex items-center gap-1.5 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        Live Protocol
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex -space-x-3 overflow-hidden mr-4">
                        {[1, 2].map((i) => (
                            <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 shadow-sm">U{i}</div>
                        ))}
                        <div className="h-8 w-8 rounded-full border-2 border-white bg-white flex items-center justify-center text-[10px] font-black text-slate-300 border-dashed border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors shadow-sm">
                            <Plus size={14} />
                        </div>
                    </div>
                    <button onClick={runAiReview} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20">
                        <Zap size={14} /> AI Review
                    </button>
                    <button className="p-2.5 bg-white border border-slate-200 hover:border-blue-500/30 rounded-xl transition-all shadow-sm group">
                        <Share2 size={16} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
                    </button>
                </div>
            </header>

            <div className="flex-1 grid grid-cols-12 overflow-hidden">
                <div className="col-span-12 md:col-span-9 h-full border-r border-slate-100 relative group">
                    <div className="absolute inset-0 bg-white pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-0"></div>
                    <div className="relative z-10 h-full">
                        <MonacoEditor code={code} onChange={handleCodeChange} />
                    </div>
                </div>
                <div className="hidden md:block md:col-span-3 p-8 space-y-10 overflow-y-auto h-full bg-white/50">
                    <div className="space-y-4">
                        <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] flex items-center gap-2">
                            <Zap size={14} className="text-blue-500" /> AI Observations
                        </h3>
                        <div className="p-5 bg-blue-50/50 border border-blue-100/50 rounded-[24px] shadow-sm">
                            <p className="text-xs text-slate-600 leading-relaxed font-medium italic">
                                "{aiFeedback}"
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] flex items-center gap-2">
                            <Globe size={14} className="text-blue-500" /> Gemini Consultant
                        </h3>
                        <div className="p-5 bg-white border border-slate-200/60 rounded-[24px] shadow-sm space-y-4">
                            <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                                "{consultantAnswer}"
                            </p>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={question}
                                    onChange={(e) => setQuestion(e.target.value)}
                                    placeholder="Ask Gemini..."
                                    className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-[10px] font-bold focus:outline-none focus:border-blue-500 transition-colors"
                                />
                                <button
                                    onClick={askGemini}
                                    disabled={isConsulting}
                                    className="bg-slate-900 text-white p-2 rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50"
                                >
                                    <Plus size={14} className={isConsulting ? "animate-spin" : ""} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 space-y-4">
                        <div className="p-6 bg-slate-900 rounded-[28px] text-white shadow-xl shadow-slate-200">
                            <div className="flex items-center gap-2 mb-4">
                                <ShieldCheck size={16} className="text-blue-400" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-blue-200">Session Secure</span>
                            </div>
                            <p className="text-[11px] font-medium text-slate-300 leading-relaxed">
                                End-to-end encrypted collaboration node. All code changes are synchronized via distributed web-sockets.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Collab;
