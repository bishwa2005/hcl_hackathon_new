import React, { useState } from 'react';
import { CheckCircle2, Play, Lock, BookOpen, Bot, Award, Sparkles, Clock, ChevronRight, Layers, Filter, HelpCircle, Code2, SlidersHorizontal, Loader2, Check } from 'lucide-react';
import { adaptPath } from '../api';

export default function RoadmapVisualizer({ path, onOpenNodeModal, onOpenQuiz, onOpenTutor, onPathAdapted }) {
  const [selectedPhaseFilter, setSelectedPhaseFilter] = useState('All');
  const [isAdaptOpen, setIsAdaptOpen] = useState(false);
  const [adaptFeedback, setAdaptFeedback] = useState('');
  const [isAdapting, setIsAdapting] = useState(false);

  if (!path) {
    return (
      <div className="glass-panel text-center py-20 px-4 space-y-4 max-w-xl mx-auto my-12">
        <div className="h-16 w-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-indigo-400">
          <Layers className="h-8 w-8 animate-pulse" />
        </div>
        <h3 className="text-xl font-bold text-white font-heading">No Active Roadmap Selected</h3>
        <p className="text-sm text-slate-400">Select an existing roadmap from your dashboard or use the AI Generator to synthesize a custom learning trajectory.</p>
      </div>
    );
  }

  const phases = ['All', ...new Set(path.nodes?.map(n => n.phase) || [])];
  const filteredNodes = selectedPhaseFilter === 'All' 
    ? path.nodes 
    : path.nodes?.filter(n => n.phase === selectedPhaseFilter);

  const completedCount = path.nodes?.filter(n => n.status === 'completed').length || 0;
  const totalCount = path.nodes?.length || 0;

  const handleAdaptSubmit = async (e) => {
    e.preventDefault();
    if (!adaptFeedback.trim() || isAdapting) return;

    setIsAdapting(true);
    try {
      const res = await adaptPath({ pathId: path.id, feedback: adaptFeedback });
      if (res.success && res.path) {
        if (onPathAdapted) onPathAdapted(res.path);
        setIsAdaptOpen(false);
        setAdaptFeedback('');
      }
    } catch (err) {
      console.error("Failed to adapt path:", err);
    } finally {
      setIsAdapting(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Path Header */}
      <div className="glass-panel-glow p-6 sm:p-7 space-y-5 border border-slate-800/80 rounded-2xl bg-slate-950/80">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge badge-indigo text-[10px]">{path.category}</span>
              <span className="badge badge-cyan text-[10px]">{path.targetLevel}</span>
              <span className="badge badge-emerald text-[10px]">{totalCount} Modules</span>
              {path.learningStyle && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-950/60 border border-purple-800/50 text-purple-300">
                  🎯 {path.learningStyle}
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">{path.title}</h2>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">{path.description}</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            
            {/* Adapt Button */}
            <button
              onClick={() => setIsAdaptOpen(!isAdaptOpen)}
              className="p-3.5 rounded-xl bg-slate-900 border border-indigo-500/40 text-indigo-300 hover:text-white hover:bg-indigo-600/20 font-bold text-xs flex items-center gap-2 transition-all shadow-md"
            >
              <SlidersHorizontal className="h-4 w-4 text-indigo-400" />
              <span>Adapt Roadmap</span>
            </button>

            {/* Mastery Pill */}
            <div className="flex items-center gap-4 bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 shrink-0 shadow-inner">
              <div className="text-right">
                <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Path Mastery</div>
                <div className="text-xl font-black text-indigo-400 font-heading font-mono">{path.progressPercentage}%</div>
              </div>
              <div className="h-11 w-11 rounded-full bg-indigo-500/20 border-2 border-indigo-400 flex items-center justify-center text-xs font-black text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.25)]">
                {completedCount}/{totalCount}
              </div>
            </div>

          </div>
        </div>

        {/* Adapt Roadmap Collapsible Form */}
        {isAdaptOpen && (
          <form onSubmit={handleAdaptSubmit} className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/40 space-y-3 animate-fade-in">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-300">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>AI Adaptive Feedback: Fine-tune this roadmap to your changing needs</span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={adaptFeedback}
                onChange={(e) => setAdaptFeedback(e.target.value)}
                placeholder="e.g. 'I want more hands-on coding projects' or 'Skip basic syntax, focus on vector databases'..."
                className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                disabled={!adaptFeedback.trim() || isAdapting}
                className="btn-primary px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 disabled:opacity-50"
              >
                {isAdapting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                <span>Update Roadmap</span>
              </button>
            </div>
          </form>
        )}

        {/* Phase Filter Tabs */}
        <div className="flex items-center gap-2 pt-3 border-t border-slate-800/80 overflow-x-auto pb-1">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mr-2 shrink-0">
            <Filter className="h-3.5 w-3.5 text-indigo-400" />
            <span>Filter Phase:</span>
          </div>
          {phases.map((phase) => (
            <button
              key={phase}
              onClick={() => setSelectedPhaseFilter(phase)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                selectedPhaseFilter === phase
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-slate-900/70 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80'
              }`}
            >
              {phase}
            </button>
          ))}
        </div>
      </div>

      {/* Nodes Timeline / Flow Layout */}
      <div className="relative space-y-6">
        
        {/* Connecting Line background */}
        <div className="absolute left-6 lg:left-8 top-8 bottom-8 w-1 bg-gradient-to-b from-indigo-500 via-cyan-500 to-slate-800 rounded-full z-0 hidden sm:block shadow-[0_0_10px_rgba(99,102,241,0.3)]"></div>

        {filteredNodes?.map((node, index) => {
          const isCompleted = node.status === 'completed';
          const isInProgress = node.status === 'in-progress';
          const isLocked = node.status === 'locked';

          return (
            <div key={node.id} className="relative z-10 sm:pl-16 transition-all group">
              
              {/* Node Connector Dot */}
              <div className={`absolute left-3 lg:left-5 top-6 h-7 w-7 rounded-full hidden sm:flex items-center justify-center font-bold text-xs shadow-lg transition-transform group-hover:scale-110 ${
                isCompleted
                  ? 'bg-emerald-500 text-slate-950 shadow-emerald-500/40 ring-4 ring-emerald-500/20 font-black'
                  : isInProgress
                    ? 'bg-indigo-500 text-white shadow-indigo-500/50 ring-4 ring-indigo-500/30 animate-pulse'
                    : 'bg-slate-800 text-slate-500 ring-4 ring-slate-900'
              }`}>
                {isCompleted ? '✓' : isLocked ? '🔒' : index + 1}
              </div>

              {/* Node Card */}
              <div className={`p-6 rounded-2xl border transition-all duration-200 ${
                isInProgress
                  ? 'glass-panel-glow border-indigo-500/60 shadow-xl shadow-indigo-500/10'
                  : isCompleted
                    ? 'glass-panel border-slate-800/90 hover:border-emerald-500/40'
                    : 'glass-panel border-slate-900 opacity-75 hover:opacity-100 hover:border-slate-700'
              }`}>
                
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                  
                  <div className="space-y-3 flex-1">
                    
                    {/* Header info */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-indigo-400 tracking-wide uppercase">{node.phase}</span>
                      {node.milestoneTitle && (
                        <>
                          <span className="text-slate-600">•</span>
                          <span className="text-xs font-semibold text-cyan-300 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40">
                            🏆 {node.milestoneTitle}
                          </span>
                        </>
                      )}
                      <span className="text-slate-600">•</span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-cyan-400" />
                        {node.estimatedHours} Hours
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="text-xs text-amber-400 font-semibold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        +{node.xpReward || 150} XP
                      </span>
                    </div>

                    {/* Title */}
                    <h3 
                      onClick={() => onOpenNodeModal(node)}
                      className="text-lg sm:text-xl font-bold text-white font-heading cursor-pointer hover:text-indigo-300 transition-colors flex items-center gap-2"
                    >
                      <span>{node.title}</span>
                      <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{node.description}</p>

                    {/* Why Recommended AI callout */}
                    {node.whyRecommended && (
                      <div className="p-3 rounded-xl bg-indigo-950/30 border border-indigo-800/40 text-xs text-indigo-200 flex items-start gap-2">
                        <Sparkles className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white">Why recommended: </strong>
                          <span className="text-indigo-200/90">{node.whyRecommended}</span>
                        </div>
                      </div>
                    )}

                    {/* Practical Project deliverable */}
                    {node.project && (
                      <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 flex items-start gap-2">
                        <Code2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white">Portfolio Milestone: </strong>
                          <span className="text-cyan-300 font-semibold">{node.project.title}</span>
                          <p className="text-slate-400 text-[11px] mt-0.5">{node.project.description}</p>
                        </div>
                      </div>
                    )}

                    {/* Key Concepts Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {node.keyConcepts?.map((concept, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-md bg-slate-900/90 border border-slate-800 text-[11px] text-indigo-300 font-mono">
                          #{concept}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions & Status Pill */}
                  <div className="flex flex-wrap lg:flex-col items-end justify-between lg:justify-center gap-3 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-800/80">
                    
                    <span className={`badge ${
                      isCompleted ? 'badge-emerald' : isInProgress ? 'badge-indigo' : 'badge-amber'
                    }`}>
                      {isCompleted ? 'Completed' : isInProgress ? 'In Progress' : 'Locked'}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onOpenTutor(node)}
                        className="btn-secondary py-2 px-3 text-xs border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 flex items-center gap-1.5"
                        title="Open AI Tutor with this module's context"
                      >
                        <Bot className="h-3.5 w-3.5 text-cyan-400" />
                        <span>AI Mentor</span>
                      </button>

                      <button
                        onClick={() => onOpenNodeModal(node)}
                        className="btn-secondary py-2 px-3 text-xs flex items-center gap-1.5"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Resources</span>
                      </button>

                      <button
                        onClick={() => onOpenQuiz(node)}
                        className="btn-primary py-2 px-3 text-xs flex items-center gap-1.5"
                      >
                        <Award className="h-3.5 w-3.5" />
                        <span>Quiz</span>
                      </button>
                    </div>

                  </div>

                </div>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}
