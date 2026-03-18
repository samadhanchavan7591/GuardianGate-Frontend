import React, { useState } from 'react';
import api from '../../api/axiosConfig';
import toast from 'react-hot-toast';

const RegisterForm = ({ onSwitch }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    firstName: '',
    lastName: '',
    role: 'USER' 
  });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      
      const res = await api.post('/register', formData);
      toast.success(res.data);
      onSwitch(); 
    } catch (err) { 
  const inputClass = "w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all mb-4";

  return (
    <div className="w-full max-w-md bg-slate-800/40 p-8 rounded-3xl border border-white/5 backdrop-blur-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Create Identity</h2>
      <form onSubmit={handleRegister}>
        <div className="grid grid-cols-2 gap-4">
          <input 
            placeholder="First Name" 
            className={inputClass}
            onChange={(e) => setFormData({...formData, firstName: e.target.value})}
          />
          <input 
            placeholder="Last Name" 
            className={inputClass}
            onChange={(e) => setFormData({...formData, lastName: e.target.value})}
          />
        </div>
        <input 
          placeholder="Username" 
          className={inputClass}
          onChange={(e) => setFormData({...formData, username: e.target.value})}
        />
        <input 
          type="password" 
          placeholder="Password" 
          className={inputClass}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
        />
        <select 
          className={inputClass}
          value={formData.role}
          onChange={(e) => setFormData({...formData, role: e.target.value})}
        >
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>
        
        <button type="submit" className="w-full bg-indigo-600 py-3 rounded-xl font-bold hover:bg-indigo-500 transition-all">
          Register User
        </button>
      </form>
    </div>
  );
};

export default RegisterForm ;