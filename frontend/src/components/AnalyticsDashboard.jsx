import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { BarChart3, Trophy, Target, Sparkles, Award, Zap, TrendingUp, Flame, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';

export default function AnalyticsDashboard({ user }) {
  const radarData = user?.skillsRadar || [
    { skill: "Frontend", level: 75, target: 90 },
    { skill: "Backend", level: 60, target: 85 },
    { skill: "AI / Prompting", level: 50, target: 80 },
    { skill: "Databases", level: 65, target: 85 },
    { skill: "DevOps", level: 40, target: 70 },
    { skill: "Security", level: 45, target: 75 }
  ];

  const xpHistory = [
    { day: "Mon", xp: 120 },
    { day: "Tue", xp: 200 },
    { day: "Wed", xp: 150 },
    { day: "Thu", xp: 280 },
    { day: "Fri", xp: 350 },
    { day: "Sat", xp: 180 },
    { day: "Sun", xp: 250 }
  ];

  const badges = [
    { id: 1, title: "Fast Starter", desc: "Completed first milestone on day 1", icon: Zap, unlocked: true, color: "text-amber-400 border-amber-500/40 bg-amber-500/10" },
    { id: 2, title: "Prompt Engineer", desc: "Consulted AI Tutor 10+ times", icon: Sparkles, unlocked: true, color: "text-cyan-400 border-cyan-500/40 bg-cyan-500/10" },
    { id: 3, title: "Quiz Master", desc: "Scored 100% on 3 adaptive quizzes", icon: Award, unlocked: true, color: "text-indigo-400 border-indigo-500/40 bg-indigo-500/10" },
    { id: 4, title: "7-Day Streak", desc: "Maintain daily streak for a week", icon: Flame, unlocked: (user?.streakDays || 0) >= 7, color: "text-rose-400 border-rose-500/40 bg-rose-500/10" },
    { id: 5, title: "Architect Pro", desc: "Complete all Full-Stack modules", icon: ShieldCheck, unlocked: false, color: "text-emerald-400 border-emerald-500/40 bg-emerald-500/10" },
  ];

  const level = user?.level || 3;
  const xp = user?.xp || 850;
  const nextLevelXp = level * 300;
  const levelProgress = Math.min(100, Math.round(((xp % 300) / 300) * 100));

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Analytics Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge badge-indigo text-[10px]">Real-Time Diagnostics</span>
            <span className="badge badge-emerald text-[10px]">Live Telemetry</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">Skill Mastery & Performance Analytics</h2>
          <p className="text-slate-400 text-sm mt-0.5">Visualizing proficiency levels, XP velocity curves, and competency gaps.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="glass-panel px-4 py-2.5 flex items-center gap-3 border-amber-500/30 shadow-md">
            <Trophy className="h-6 w-6 text-amber-400 animate-bounce" />
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Current Standing</div>
              <div className="text-sm font-black text-white font-heading">Level {level} Veteran</div>
            </div>
          </div>
        </div>
      </div>

      {/* Level XP Progress Bar Card */}
      <div className="glass-panel p-6 space-y-3.5 border-indigo-500/30">
        <div className="flex justify-between items-center text-xs font-semibold">
          <span className="text-slate-300 flex items-center gap-2">
            <Zap className="h-4 w-4 text-indigo-400" />
            Level {level} Progress to Level {level + 1}
          </span>
          <span className="text-indigo-300 font-mono font-bold">{xp} / {nextLevelXp} XP ({levelProgress}%)</span>
        </div>
        <div className="w-full h-3.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-0.5">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 rounded-full transition-all duration-700 shadow-sm"
            style={{ width: `${levelProgress}%` }}
          ></div>
        </div>
      </div>

      {/* Dual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Radar Skill Matrix */}
        <div className="glass-panel-glow p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-indigo-400" />
              <h3 className="text-base font-bold font-heading text-white">Skill Competency Matrix</h3>
            </div>
            <span className="badge badge-indigo text-[10px]">Radar View</span>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#334155" strokeDasharray="2 2" />
                <PolarAngleAxis dataKey="skill" stroke="#94a3b8" tick={{ fill: '#cbd5e1', fontSize: 11, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                <Radar name="Current Proficiency" dataKey="level" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
                <Radar name="Target Competency" dataKey="target" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-6 text-xs text-slate-300 pt-3 border-t border-slate-800/80">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-indigo-500 shadow-[0_0_8px_#6366f1]"></div>
              <span className="font-medium">Current Proficiency</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]"></div>
              <span className="font-medium">Target Competency</span>
            </div>
          </div>
        </div>

        {/* Weekly XP Velocity Bar Chart */}
        <div className="glass-panel p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="h-5 w-5 text-emerald-400" />
              <h3 className="text-base font-bold font-heading text-white">Weekly Experience Velocity</h3>
            </div>
            <span className="badge badge-emerald text-[10px]">+1,480 XP Total</span>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={xpHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }} />
                <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', color: '#fff', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}
                  cursor={{ fill: 'rgba(99, 102, 241, 0.12)' }}
                />
                <Bar dataKey="xp" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="text-xs text-slate-400 text-center border-t border-slate-800/80 pt-3 flex items-center justify-center gap-2">
            <span>⚡ Consistent learning yields 3x faster retention. Keep up your daily modules!</span>
          </div>
        </div>

      </div>

      {/* Achievement Badges Showcase */}
      <div className="glass-panel p-6 sm:p-7 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-amber-400" />
            <h3 className="text-lg font-bold font-heading text-white">Skill Milestones & Badges</h3>
          </div>
          <span className="text-xs text-slate-400 font-semibold">{badges.filter(b => b.unlocked).length} / {badges.length} Unlocked</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 pt-2">
          {badges.map((b) => {
            const Icon = b.icon;
            return (
              <div 
                key={b.id} 
                className={`p-4 rounded-xl border flex flex-col items-center text-center gap-2.5 transition-all ${
                  b.unlocked
                    ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                    : 'bg-slate-950/40 border-slate-900/80 opacity-50'
                }`}
              >
                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center border ${b.color} shadow-sm`}>
                  {b.unlocked ? <Icon className="h-6 w-6" /> : <Lock className="h-5 w-5 text-slate-600" />}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">{b.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-snug">{b.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
