import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Github, Twitter, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-200/60 pt-10 pb-6">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 group transition-transform hover:scale-[1.01] mb-4">
                            <div className="bg-blue-600 p-1.5 rounded-lg shadow-sm group-hover:shadow-blue-200 transition-all">
                                <Layers size={18} className="text-white" />
                            </div>
                            <span className="text-lg font-black bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent tracking-tighter uppercase">
                                DevForge
                            </span>
                        </Link>
                        <p className="text-xs font-medium text-slate-500 leading-relaxed mb-4">
                            The elite collaboration network for developers. Scalable, secure, and integrated with the world's best AI.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="h-10 w-10 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:bg-white transition-all">
                                <Twitter size={16} />
                            </a>
                            <a href="#" className="h-10 w-10 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:bg-white transition-all">
                                <Github size={16} />
                            </a>
                            <a href="#" className="h-10 w-10 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:bg-white transition-all">
                                <Linkedin size={16} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase text-slate-900 tracking-widest mb-4 border-l-2 border-blue-600 pl-3">Platform</h4>
                        <ul className="space-y-2.5">
                            <li><Link to="/gigs" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Elite Gigs</Link></li>
                            <li><Link to="/collab" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Collaboration Node</Link></li>
                            <li><Link to="/ai-review" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">AI Review Engine</Link></li>
                            <li><Link to="/profile" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Developer Profile</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase text-slate-900 tracking-widest mb-4 border-l-2 border-blue-600 pl-3">Support</h4>
                        <ul className="space-y-2.5">
                            <li><a href="mailto:support@devforge.com" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Help Center</a></li>
                            <li><a href="#" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">System Status</a></li>
                            <li><a href="#" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">API Documentation</a></li>
                            <li><a href="#" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Community Guidelines</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase text-slate-900 tracking-widest mb-4 border-l-2 border-blue-600 pl-3">Legal</h4>
                        <ul className="space-y-2.5">
                            <li><a href="#" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Cookie Policy</a></li>
                            <li><a href="#" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Security Disclosures</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                        &copy; {new Date().getFullYear()} DevForge Network. All rights reserved.
                    </p>
                    <p className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                        Built with <Heart size={12} className="text-red-500" /> for developers.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
