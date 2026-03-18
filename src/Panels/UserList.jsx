import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import { Trash2, Shield, User, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const UserList = ({ refreshTrigger, currentUser }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/getUsers');
      setUsers(res.data);
    } catch (err) {
      
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [refreshTrigger]);

  const handleDelete = async (id) => {
    try {
     
      const res = await api.delete(`/deleteUser/${id}/${currentUser.role}`);
      toast.success(res.data);
      fetchUsers();
    } catch (err) {}
  };

 
  const filteredUsers = users.filter(u => {
    if (currentUser.role === 'ADMIN') {
      return true; 
    }
    
    return u.role !== 'ADMIN'; 
  });

  if (loading) return <div className="text-center p-10 text-slate-500">Synchronizing Data...</div>;

  return (
    <div className="bg-slate-800/20 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-md">
      <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
        <h3 className="font-bold flex items-center gap-2">
          <Shield size={18} className="text-indigo-400" /> 
          {currentUser.role === 'ADMIN' ? 'Full Directory' : 'Employee Directory'}
        </h3>
        <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded">
          {filteredUsers.length} Nodes Visible
        </span>
      </div>

      <table className="w-full text-left">
        <thead className="text-[10px] text-slate-500 uppercase tracking-widest bg-slate-900/30">
          <tr>
            <th className="p-4">Identity</th>
            <th>Role</th>
            <th className="text-right p-4">Actions</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          <AnimatePresence>
            {filteredUsers.map((u) => (
              <motion.tr 
                key={u.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="border-t border-white/5 hover:bg-white/[0.02] transition-colors"
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                      <User size={14} />
                    </div>
                    <div>
                      <p className="font-medium text-white">{u.firstName} {u.lastName}</p>
                      <p className="text-[10px] text-slate-500">@{u.username}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${
                    u.role === 'ADMIN' ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="p-4 text-right">
                 
                  {currentUser.role === 'ADMIN' && (
                    <button 
                      onClick={() => handleDelete(u.id)} 
                      className="p-2 hover:bg-red-500/10 rounded-lg text-slate-500 hover:text-red-400 transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                  {currentUser.role !== 'ADMIN' && (
                    <Lock size={14} className="ml-auto text-slate-700" />
                  )}
                </td>
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
      
      {filteredUsers.length === 0 && (
        <div className="p-10 text-center text-slate-500 italic">
          No accessible data for your permission level.
        </div>
      )}
    </div>
  );
};

export default UserList;