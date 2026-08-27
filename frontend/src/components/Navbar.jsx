import React, { useState } from 'react';
import { 
  Compass, 
  Sparkles, 
  Map, 
  Bot, 
  Award, 
  BarChart3, 
  Flame, 
  Zap, 
  LogOut, 
  User, 
  ChevronDown, 
  Home, 
  Users,
  Shield
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, user, onLogout, onOpenAuth, onGoLanding }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const level = user?.level || 1;
  const xp = user?.xp || 0;
  const streak = user?.streakDays || 0;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Compass },
    { id: 'generator', label: 'AI Generator', icon: Sparkles },
    { id: 'roadmap', label: 'Roadmap Flow', icon: Map },
    { id: 'tutor', label: 'AI Tutor Lab', icon: Bot },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'certificates', label: 'Certificates', icon: Award }
  ];

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-8 py-3.5 transition-all shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo & Name */}
        <div 
          className="flex items-center gap-3 cursor-pointer group select-none" 
          onClick={() => setActiveTab('dashboard')}
        >
          <div className="relative h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-all duration-300 group-hover:scale-105">
            <div className="h-full w-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Zap className="h-5 w-5 text-indigo-400 fill-indigo-400/20 group-hover:text-cyan-300 transition-colors" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black font-heading bg-gradient-to-r from-white via-slate-100 to-indigo-300 bg-clip-text text-transparent tracking-tight">
                LearnCraft <span className="text-indigo-400 group-hover:text-cyan-400 transition-colors">AI</span>
              </h1>
              <span className="badge badge-indigo text-[10px] py-0.5 font-bold tracking-wider">PRO</span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block font-medium">Personalized Career & Skill Accelerator</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex items-center gap-1.5 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800/90 shadow-inner overflow-x-auto max-w-full">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-600/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
                }`}
              >
                <Icon className={`h-4 w-4 transition-transform duration-200 ${isActive ? 'text-white scale-110' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-cyan-400 rounded-full shadow-[0_0_8px_#06b6d4]"></span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Stats & Profile Dropdown */}
        <div className="flex items-center gap-3">
          {/* Streak Counter */}
          <div 
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold shadow-sm hover:bg-amber-500/15 transition-all cursor-default" 
            title="Daily Active Learning Streak"
          >
            <Flame className="h-4 w-4 fill-amber-400 text-amber-400 animate-pulse" />
            <span>{streak} Days</span>
          </div>

          {/* Level & XP Badge */}
          <div className="flex items-center gap-2.5 bg-slate-900/90 border border-indigo-500/30 px-3 py-1.5 rounded-lg shadow-inner hover:border-indigo-400/50 transition-all cursor-default">
            <div className="h-6 w-6 rounded-full bg-indigo-500/20 border border-indigo-400/60 flex items-center justify-center text-indigo-300 text-xs font-black shadow-[0_0_10px_rgba(99,102,241,0.3)]">
              {level}
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Level {level}</span>
              <span className="text-xs font-extrabold text-indigo-300 font-mono">{xp} XP</span>
            </div>
          </div>

          {/* User Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all text-left"
            >
              <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white text-xs font-bold shadow-md">
                {getInitials(user?.name)}
              </div>
              <div className="hidden lg:flex flex-col pr-1">
                <span className="text-xs font-bold text-white leading-none truncate max-w-[90px]">
                  {user?.name || 'Learner'}
                </span>
                <span className="text-[10px] text-slate-400 truncate max-w-[90px] leading-tight">
                  {user?.targetRole || user?.title || 'Engineer'}
                </span>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <>
                <div 
                  className="fixed inset-0 z-30" 
                  onClick={() => setDropdownOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl shadow-black/80 py-2 z-40 animate-fade-in divide-y divide-slate-800/80">
                  
                  <div className="px-4 py-2.5">
                    <div className="text-xs font-bold text-white truncate">{user?.name || 'Learner'}</div>
                    <div className="text-[11px] text-slate-400 truncate">{user?.email || 'learner@learncraft.ai'}</div>
                    <div className="mt-1 text-[10px] text-indigo-400 font-medium truncate">{user?.title || user?.targetRole}</div>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => { setDropdownOpen(false); onGoLanding && onGoLanding(); }}
                      className="w-full px-4 py-2 text-left text-xs text-slate-300 hover:text-white hover:bg-slate-800/70 flex items-center gap-2.5 transition-colors"
                    >
                      <Home className="h-3.5 w-3.5 text-slate-400" />
                      <span>Explore Landing Page</span>
                    </button>
                    <button
                      onClick={() => { setDropdownOpen(false); onOpenAuth && onOpenAuth('signup'); }}
                      className="w-full px-4 py-2 text-left text-xs text-slate-300 hover:text-white hover:bg-slate-800/70 flex items-center gap-2.5 transition-colors"
                    >
                      <Users className="h-3.5 w-3.5 text-slate-400" />
                      <span>Switch / Create User</span>
                    </button>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => { setDropdownOpen(false); onLogout && onLogout(); }}
                      className="w-full px-4 py-2 text-left text-xs text-rose-400 hover:bg-rose-500/10 flex items-center gap-2.5 transition-colors font-semibold"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>

                </div>
              </>
            )}
          </div>

        </div>

      </div>
    </header>
  );
}
