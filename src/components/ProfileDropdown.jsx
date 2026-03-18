import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, LogOut, ChevronDown, Cpu, Globe, Database } from 'lucide-react';

const ProfileDropdown = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-3 bg-white/5 border border-white/10 p-1.5 pr-4 rounded-full hover:bg-white/10 transition-all">
        <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white"><User size={18} /></div>
        <div className="text-left hidden sm:block">
          <p className="text-xs font-bold leading-none text-white">{user?.firstName || 'User'}</p>
          <p className="text-[10px] text-indigo-400 font-mono uppercase">{user?.role}</p>
        </div>
        <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute right-0 mt-3 w-60 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-4 z-50">
            <p className="text-[10px] text-slate-500 font-bold mb-3 uppercase tracking-widest">System Stack</p>
            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-3 text-xs text-slate-300"><Cpu size={14} className="text-indigo-500"/> Spring Boot 3</div>
              <div className="flex items-center gap-3 text-xs text-slate-300"><Globe size={14} className="text-indigo-500"/> React Vite</div>
              <div className="flex items-center gap-3 text-xs text-slate-300"><Database size={14} className="text-indigo-500"/> MySQL DB</div>
            </div>
            <button onClick={onLogout} className="w-full flex items-center gap-2 pt-3 border-t border-white/5 text-red-400 text-xs font-bold hover:text-red-300">
              <LogOut size={14} /> Terminate Session
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileDropdown;