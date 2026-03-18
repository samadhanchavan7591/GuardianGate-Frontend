import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { UserPlus } from 'lucide-react';
import api from '../api/axiosConfig';

const UserForm = ({ onUserAdded }) => {
  const [formData, setFormData] = useState({ username: '', password: '', role: 'Employee' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/register', formData);
      toast.success(response.data);
      setFormData({ username: '', password: '', role: 'Employee' });
      if (onUserAdded) onUserAdded(); 
    
    }catch(error){
  console.log("Error");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800/40 p-8 rounded-3xl border border-white/5 backdrop-blur-sm"
    >
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
        <input 
          type="text"
          placeholder="Username"
          className="flex-1 bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          value={formData.username}
          onChange={(e) => setFormData({...formData, username: e.target.value})}
        />
        <input 
          type="password"
          placeholder="Password"
          className="flex-1 bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
        />
        <select 
          className="bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 outline-none"
          value={formData.role}
          onChange={(e) => setFormData({...formData, role: e.target.value})}
        >
          <option value="Admin">Admin</option>
          <option value="Employee">Employee</option>
        </select>
        <button type="submit" className="bg-indigo-600 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-500 transition-all">
          <UserPlus size={20} /> Register
        </button>
      </form>
    </motion.div>
  );
};
export default UserForm;