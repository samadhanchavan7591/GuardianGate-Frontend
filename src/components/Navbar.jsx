import { motion } from 'framer-motion';
import { Shield, Activity } from 'lucide-react';
import ProfileDropdown from './ProfileDropdown';

const Navbar = ({ user, onLogout }) => (
  <motion.nav 
    initial={{ y: -100 }} 
    animate={{ y: 0 }}
    className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/50 border-b border-white/10 px-8 py-4 flex justify-between items-center"
  >
    <div className="flex items-center gap-3">
      <div className="p-2 bg-indigo-600 rounded-lg shadow-[0_0_15px_rgba(79,70,229,0.5)]">
        <Shield className="text-white" size={24} />
      </div>
      <h1 className="text-xl font-bold tracking-tight text-white">
        GuardianGate <span className="text-xs font-mono text-indigo-400 ml-2">v1.0</span>
      </h1>
    </div>

    <div className="flex gap-6 items-center">
      <div className="hidden md:flex gap-2 items-center text-sm font-medium text-slate-400">
        <Activity size={16} className="text-emerald-400 animate-pulse" />
        <span>System Active</span>
      </div>
      
     
      {user && <ProfileDropdown user={user} onLogout={onLogout} />}
    </div>
  </motion.nav>
);

export default Navbar;