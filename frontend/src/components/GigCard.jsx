import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Wallet, Users, ChevronRight } from 'lucide-react';

const GigCard = ({ gig }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, shadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" }}
            className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm transition-all cursor-pointer group"
        >
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold group-hover:text-blue-600 transition-colors uppercase tracking-tight text-slate-800">
                    {gig.title}
                </h3>
                <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border border-blue-100/50">
                    ${gig.budget}
                </span>
            </div>

            <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed">
                {gig.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
                {gig.skillsRequired?.map((skill, idx) => (
                    <span
                        key={idx}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-md text-[9px] font-black uppercase text-slate-500 tracking-tighter"
                    >
                        {skill}
                    </span>
                ))}
            </div>

            <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-4 text-slate-400">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-tighter">
                        <Clock size={12} className="text-blue-500" />
                        <span>2 days left</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-tighter">
                        <Users size={12} className="text-blue-500" />
                        <span>{gig.bids?.length || 0} Bids</span>
                    </div>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-blue-600 tracking-widest group-hover:gap-2.5 transition-all">
                    Apply <ChevronRight size={14} />
                </div>
            </div>
        </motion.div>
    );
};

export default GigCard;
