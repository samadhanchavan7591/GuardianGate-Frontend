import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import AuthPage from './components/AuthPage';
import UserList from './Panels/UserList';
import ProfileDropdown from './components/ProfileDropdown';
import { ShieldCheck } from 'lucide-react';

function App() {
  const [user, setUser] = useState(null); 
  const [refresh, setRefresh] = useState(0);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('gate_user');
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200">
      <Toaster position="top-right" />
      
   
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/50 border-b border-white/10 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-indigo-500" size={24} />
          <h1 className="text-xl font-bold">GuardianGate</h1>
        </div>
        {user && <ProfileDropdown user={user} onLogout={handleLogout} />}
      </nav>

      
<main className="max-w-6xl mx-auto px-6 py-12">
  {!user ? (
    <AuthPage onLoginSuccess={(data) => setUser(data)} />
  ) : (
    <div className="space-y-10">
      
      {user.role === 'ADMIN' && (
        <section>
          <h2 className="text-xl font-bold mb-4 text-indigo-400">Add New Identity</h2>
          <UserForm onUserAdded={() => setRefresh(r => r + 1)} />
        </section>
      )}

     
      <section>
        <UserList refreshTrigger={refresh} currentUser={user} />
      </section>
    </div>
  )}
</main>
    </div>
  );
}

export default App;