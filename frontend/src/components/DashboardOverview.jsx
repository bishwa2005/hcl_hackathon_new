import React from 'react';
import { Play, Sparkles, Trophy, Clock, CheckCircle2, ArrowRight, Bot, Target, BookOpen, Flame, Compass, Star, ChevronRight } from 'lucide-react';

export default function DashboardOverview({ user, paths, activePath, setActivePath, setActiveTab, onOpenNodeModal }) {
  const currentPath = activePath || paths[0];
  const completedNodes = currentPath?.nodes?.filter(n => n.status === 'completed').length || 0;
  const totalNodes = currentPath?.nodes?.length || 0;
  const progressPercent = currentPath?.progressPercentage || 0;
  const nextNode = currentPath?.nodes?.find(n => n.status === 'in-progress' || n.status === 'completed') || currentPath?.nodes?.[0];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-950/80 via-slate-900 to-slate-950 border border-indigo-500/30 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 -mb-16 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/40 text-indigo-300 text-xs font-semibold shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
              <span>AI Learning Accelerator Active</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-white tracking-tight leading-tight">
              Welcome back, <span className="bg-gradient-to-r from-indigo-300 via-indigo-200 to-cyan-300 bg-clip-text text-transparent">{user?.name || 'Explorer'}</span>! 👋
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Your personalized curriculum is active. You are currently mastering <strong className="text-white font-semibold">{currentPath?.title || 'Full-Stack Development'}</strong>. Continue your momentum today!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button 
              onClick={() => { setActiveTab('roadmap'); if (nextNode) onOpenNodeModal(nextNode); }}
              className="btn-primary py-3 px-5 text-sm font-bold shadow-lg shadow-indigo-600/30 group"
            >
              <Play className="h-4 w-4 fill-white group-hover:scale-110 transition-transform" />
              <span>Resume Lesson</span>
            </button>
            <button 
              onClick={() => setActiveTab('generator')}
              className="btn-secondary py-3 px-5 text-sm font-semibold group"
            >
              <Sparkles className="h-4 w-4 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span>Skill Gap Analysis</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        
        <div className="glass-panel p-5 flex items-center gap-4 hover:border-indigo-500/40 transition-all">
          <div className="h-12 w-12 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-inner">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium tracking-wide">Total Experience</span>
            <div className="text-xl sm:text-2xl font-extrabold text-white font-heading font-mono">{user?.xp || 850} XP</div>
            <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <span>↑ +150 XP this week</span>
            </span>
          </div>
        </div>

        <div className="glass-panel p-5 flex items-center gap-4 hover:border-amber-500/40 transition-all">
          <div className="h-12 w-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-inner">
            <Flame className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium tracking-wide">Learning Streak</span>
            <div className="text-xl sm:text-2xl font-extrabold text-white font-heading">{user?.streakDays || 6} Days</div>
            <span className="text-[11px] text-amber-400 font-semibold flex items-center gap-1 mt-0.5">
              <span>🔥 Top 10% Consistency</span>
            </span>
          </div>
        </div>

        <div className="glass-panel p-5 flex items-center gap-4 hover:border-emerald-500/40 transition-all">
          <div className="h-12 w-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-inner">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium tracking-wide">Completed Modules</span>
            <div className="text-xl sm:text-2xl font-extrabold text-white font-heading">{completedNodes} / {totalNodes}</div>
            <span className="text-[11px] text-slate-400 font-medium mt-0.5 block">{progressPercent}% Overall Track</span>
          </div>
        </div>

        <div className="glass-panel p-5 flex items-center gap-4 hover:border-cyan-500/40 transition-all">
          <div className="h-12 w-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-inner">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium tracking-wide">Daily Target</span>
            <div className="text-xl sm:text-2xl font-extrabold text-white font-heading">{user?.dailyMinutesSpent || 22} / {user?.dailyGoalMinutes || 30}m</div>
            <span className="text-[11px] text-cyan-400 font-semibold mt-0.5 block">80% goal reached today</span>
          </div>
        </div>

      </div>

      {/* Main Focus: Active Roadmap Card & AI Assistant Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Active Roadmap Progress Card (2 Columns) */}
        <div className="lg:col-span-2 glass-panel-glow p-6 sm:p-7 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 font-bold shadow-inner">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <span className="badge badge-indigo text-[10px] mb-1">Active Career Roadmap</span>
                <h3 className="text-lg sm:text-xl font-bold text-white font-heading">{currentPath?.title}</h3>
              </div>
            </div>
            <button 
              onClick={() => setActiveTab('roadmap')}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 hover:border-indigo-500/40 transition-all"
            >
              <span>View Full Flow</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Progress Bar & Details */}
          <div className="space-y-2 bg-slate-900/50 p-4 rounded-xl border border-slate-800/80">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">Curriculum Mastery</span>
              <span className="text-indigo-400 font-bold font-mono">{progressPercent}%</span>
            </div>
            <div className="w-full h-3.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-0.5">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 rounded-full transition-all duration-700 shadow-sm"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>

          {/* Node Mini Flow */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Module Progression</h4>
              <span className="text-xs text-slate-500">{completedNodes} completed</span>
            </div>
            <div className="space-y-2.5">
              {currentPath?.nodes?.map((node, index) => {
                const isCompleted = node.status === 'completed';
                const isInProgress = node.status === 'in-progress';
                return (
                  <div 
                    key={node.id} 
                    onClick={() => { setActiveTab('roadmap'); onOpenNodeModal(node); }}
                    className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all duration-200 group ${
                      isInProgress 
                        ? 'bg-indigo-950/40 border-indigo-500/60 shadow-lg shadow-indigo-500/15 ring-1 ring-indigo-500/40'
                        : isCompleted
                          ? 'bg-slate-900/60 border-slate-800/90 hover:border-emerald-500/40 hover:bg-slate-900/90'
                          : 'bg-slate-950/40 border-slate-900/80 opacity-70 hover:opacity-100 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-transform group-hover:scale-105 ${
                        isCompleted 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
                          : isInProgress
                            ? 'bg-indigo-500/30 text-indigo-300 border border-indigo-400 animate-pulse shadow-[0_0_10px_rgba(99,102,241,0.3)]'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}>
                        {isCompleted ? '✓' : index + 1}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">{node.title}</div>
                        <div className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                          <span>{node.phase}</span>
                          <span>•</span>
                          <span>{node.estimatedHours}h est.</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`badge ${
                        isCompleted ? 'badge-emerald' : isInProgress ? 'badge-indigo' : 'badge-amber'
                      }`}>
                        {node.status}
                      </span>
                      <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* AI Tutor & Recommended Path Switcher (1 Column) */}
        <div className="space-y-6">
          
          {/* AI Tutor Launcher Box */}
          <div className="glass-panel p-6 space-y-4 border-cyan-500/30 relative overflow-hidden bg-gradient-to-b from-slate-900/90 to-slate-950/90">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400 shadow-inner">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white font-heading">AI Tutor Lab</h4>
                <p className="text-xs text-slate-400 font-medium">Contextual AI Assistant 24/7</p>
              </div>
            </div>
            
            <p className="text-xs text-slate-300 leading-relaxed">
              Stuck on coding syntax, system architectures, or algorithms? Get instant tailored breakdowns and practice quizzes.
            </p>
            
            <button 
              onClick={() => setActiveTab('tutor')}
              className="w-full btn-secondary text-xs font-bold justify-center border-cyan-500/40 hover:border-cyan-400 text-cyan-300 py-3 bg-cyan-500/10 hover:bg-cyan-500/20 shadow-md shadow-cyan-500/10"
            >
              <Bot className="h-4 w-4 text-cyan-400" />
              <span>Launch AI Tutor Lab</span>
            </button>
          </div>

          {/* Switch Career Path Selector */}
          <div className="glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-white font-heading">Career Trajectories</h4>
              <span className="text-[11px] text-slate-400">{paths?.length || 0} active</span>
            </div>
            
            <div className="space-y-2.5">
              {paths?.map((p) => {
                const isSelected = p.id === currentPath?.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => setActivePath(p)}
                    className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? 'bg-indigo-600/20 border-indigo-500 text-white font-semibold shadow-sm'
                        : 'bg-slate-900/60 border-slate-800/90 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-200">{p.title}</span>
                      <span className="text-[11px] text-indigo-400 font-mono font-bold">{p.progressPercentage}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
