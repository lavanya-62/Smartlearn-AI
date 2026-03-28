import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LineChart, Users, LogOut, Brain } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';

export const Sidebar = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const navItems = [
    { icon: LayoutDashboard, label: t.sidebar.dashboard, path: '/dashboard' },
    { icon: LineChart, label: t.sidebar.progress, path: '/progress' },
    { icon: Users, label: t.sidebar.teacher, path: '/teacher' },
  ];

  const handleLogout = () => {
    // Clear user data
    localStorage.removeItem('smartlearn_user_name');
    localStorage.removeItem('smartlearn_progress');
    // Navigate to landing page
    navigate('/');
  };

  return (
    <aside className="w-64 bg-white border-r-4 border-black h-screen sticky top-0 flex flex-col p-6">
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-yellow-400 p-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <Brain className="w-6 h-6" />
        </div>
        <span className="font-black text-xl tracking-tighter">{t.navbar.logo}</span>
      </div>

      <nav className="flex-1 space-y-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 p-3 font-bold border-2 border-transparent transition-all",
                isActive 
                  ? "bg-yellow-400 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] translate-x-[-2px] translate-y-[-2px]" 
                  : "hover:bg-gray-100"
              )
            }
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button 
        onClick={handleLogout}
        className="flex items-center gap-3 p-3 font-bold text-red-600 hover:bg-red-50 border-2 border-transparent hover:border-black transition-all mt-auto"
      >
        <LogOut className="w-5 h-5" />
        {t.sidebar.logout}
      </button>
    </aside>
  );
};
