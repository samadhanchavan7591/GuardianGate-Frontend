import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axiosConfig';
import toast from 'react-hot-toast';
import { ShieldCheck, User, Lock, UserCircle, ArrowRight } from 'lucide-react';

const AuthPage = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '', password: '', firstName: '', lastName: '', role: 'USER'
  });

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        // Login only needs username/password
        const res = await api.post('/login', { 
          username: formData.username, 
          password: formData.password 
        });
        onLoginSuccess(res.data);
        toast.success(`Welcome, ${res.data.firstName}`);
      } else {
        // Register sends all fields (ID is excluded automatically)
        const res = await api.post('/register', formData);
        toast.success(res.data);
        setIsLogin(true);
      }
    } catch (err) {}
  };

  const inputStyle = "w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all mb-4";

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <motion.div layout className="w-full max-w-md bg-white/5 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl">
        <div className="text-center mb-8">
          <ShieldCheck className="mx-auto text-indigo-500 mb-2" size={48} />
          <h2 className="text-2xl font-bold">{isLogin ? 'Secure Access' : 'Create Identity'}</h2>
        </div>

        <form onSubmit={handleAuth}>
          <AnimatePresence mode="wait">
            {!isLogin && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="First Name" className={inputStyle} onChange={e => setFormData({...formData, firstName: e.target.value})} required />
                  <input placeholder="Last Name" className={inputStyle} onChange={e => setFormData({...formData, lastName: e.target.value})} required />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <input placeholder="Username" className={inputStyle} onChange={e => setFormData({...formData, username: e.target.value})} required />
          <input type="password" placeholder="Password" className={inputStyle} onChange={e => setFormData({...formData, password: e.target.value})} required />

          {!isLogin && (
            <select className={inputStyle} value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          )}

          <button type="submit" className="w-full bg-indigo-600 py-4 rounded-xl font-bold hover:bg-indigo-500 transition-all flex justify-center items-center gap-2">
            {isLogin ? 'Sign In' : 'Register Now'} <ArrowRight size={18} />
          </button>
        </form>

        <p className="mt-6 text-center text-slate-400 text-sm cursor-pointer hover:text-white" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "New user? Create an account" : "Already have an identity? Login"}
        </p>
      </motion.div>
    </div>
  );
};

export default AuthPage;