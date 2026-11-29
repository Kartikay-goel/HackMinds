import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserCircle, Save, LogOut, Mail } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage({ isDarkMode, showToast }) {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [role, setRole] = useState(user?.role || '');
  const [github, setGithub] = useState(user?.githubUsername || '');
  const [saving, setSaving] = useState(false);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL 


  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setRole(user.role || '');
      setGithub(user.githubUsername || '');
    }
  }, [user]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Display name cannot be empty!');
      return;
    }

    setSaving(true);
    try {
      const res = await axios.put(`${API_BASE_URL}/api/users/profile`, {
        name,
        role,
        githubUsername: github,
      });
      setUser(res.data); 
      showToast('Profile Successfully Updated!');
    } catch (error) {
      showToast(error.response?.data?.error || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      showToast('Logged out successfully!');
      navigate('/');
    } catch (error) {
      showToast('Logout failed. Try again.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="mb-10 text-center md:text-left">
        <h2 className="text-4xl font-black flex items-center justify-center md:justify-start gap-3 tracking-tight text-slate-900 dark:text-white">
          <UserCircle className="text-[#6366f1]" size={36} /> Developer Profile
        </h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Manage your identity and system preferences.</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`backdrop-blur-2xl border p-6 md:p-10 rounded-[2rem] shadow-2xl ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white/70 border-slate-200'}`}>
        <div className="flex flex-col md:flex-row items-center gap-8 mb-10 pb-10 border-b border-slate-200 dark:border-white/10 text-center md:text-left">
          <div className="w-32 h-32 shrink-0 rounded-full bg-gradient-to-br from-[#6366f1] to-[#a855f7] p-1 shadow-[0_0_30px_rgba(99,102,241,0.3)]">
            <div className={`w-full h-full rounded-full flex items-center justify-center ${isDarkMode ? 'bg-[#0f172a]' : 'bg-white'}`}>
              <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#6366f1] to-[#a855f7]">
                {name ? name.charAt(0).toUpperCase() : 'D'}
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{name || 'Developer Name'}</h3>
            <p className="text-lg text-slate-500 dark:text-slate-400 mt-1">{role || 'Add a role...'}</p>
            {user?.email && (
              <p className="text-sm text-[#6366f1] dark:text-[#a855f7] flex items-center justify-center md:justify-start gap-1.5 mt-2 font-mono">
                <Mail size={14} /> {user.email}
              </p>
            )}
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">Display Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={`w-full p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6366f1] transition-all ${isDarkMode ? 'bg-[#0f172a]/80 border border-white/10 text-white' : 'bg-slate-50 border border-slate-200 text-slate-900'}`} />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">Current Role / Education</label>
              <input type="text" placeholder="e.g., Full Stack Developer" value={role} onChange={(e) => setRole(e.target.value)} className={`w-full p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6366f1] transition-all ${isDarkMode ? 'bg-[#0f172a]/80 border border-white/10 text-white' : 'bg-slate-50 border border-slate-200 text-slate-900'}`} />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">GitHub Username</label>
              <div className="relative">
                <span className="absolute left-4 top-4 text-slate-400">@</span>
                <input type="text" placeholder="username" value={github} onChange={(e) => setGithub(e.target.value)} className={`w-full pl-10 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6366f1] transition-all ${isDarkMode ? 'bg-[#0f172a]/80 border border-white/10 text-white' : 'bg-slate-50 border border-slate-200 text-slate-900'}`} />
              </div>
            </div>
          </div>

          
          <div className="pt-8 mt-8 border-t border-slate-200 dark:border-white/10 flex flex-col-reverse sm:flex-row gap-4 justify-between items-center">
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full sm:w-auto justify-center items-center gap-2 px-6 py-3 rounded-xl font-bold text-rose-500 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500 hover:text-white transition-all"
            >
              <LogOut size={18} /> Log Out
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex w-full sm:w-auto justify-center items-center gap-2 bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:-translate-y-1 disabled:opacity-50"
            >
              <Save size={20} /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
