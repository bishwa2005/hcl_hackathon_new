import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, BookOpen, Bot, ExternalLink, Award, Sparkles, Clock, CheckSquare, Square, Code2, AlertCircle, Loader2 } from 'lucide-react';
import { fetchNodeRationale } from '../api';

export default function NodeDetailModal({ node, pathId, onClose, onToggleComplete, onLaunchTutor, onStartQuiz }) {
  if (!node) return null;

  const [checkedTasks, setCheckedTasks] = useState({});
  const [rationale, setRationale] = useState(node.whyRecommended || '');
  const [loadingRationale, setLoadingRationale] = useState(!node.whyRecommended);

  useEffect(() => {
    if (!node.whyRecommended && pathId) {
      setLoadingRationale(true);
      fetchNodeRationale(pathId, node.id)
        .then(res => {
          if (res.success && res.rationale) {
            setRationale(res.rationale);
          }
        })
        .catch(err => console.error("Error fetching rationale:", err))
        .finally(() => setLoadingRationale(false));
    }
  }, [node, pathId]);

  const toggleTask = (index) => {
    setCheckedTasks(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const isCompleted = node.status === 'completed';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl animate-fade-in">
      
      <div className="glass-panel-glow w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 relative border border-indigo-500/50 rounded-2xl shadow-2xl bg-slate-950/95">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2.5 pr-8">
          <div className="flex items-center gap-2">
            <span className="badge badge-indigo text-[10px]">{node.phase}</span>
            {node.milestoneTitle && (
              <span className="badge badge-cyan text-[10px]">🏆 {node.milestoneTitle}</span>
            )}
            <span className="text-xs text-amber-400 font-semibold flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              <Clock className="h-3.5 w-3.5" />
              {node.estimatedHours} Hours • +{node.xpReward || 150} XP
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">{node.title}</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{node.description}</p>
        </div>

        {/* AI Explainability Box: "Why this was recommended" */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/60 to-purple-950/40 border border-indigo-500/40 space-y-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-indigo-300">
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span>AI Recommendation Rationale & Career Skill Alignment</span>
          </div>
          {loadingRationale ? (
            <div className="flex items-center gap-2 text-slate-400 py-1">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-400" />
              <span>Generating tailored rationale for your learning profile...</span>
            </div>
          ) : (
            <div className="text-slate-300 whitespace-pre-line leading-relaxed">
              {rationale || node.whyRecommended || "Tailored to address prerequisite knowledge gaps and accelerate portfolio mastery."}
            </div>
          )}
        </div>

        {/* Portfolio Milestone Project */}
        {node.project && (
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-cyan-300">
              <Code2 className="h-4 w-4 text-cyan-400" />
              <span>Hands-on Milestone Deliverable</span>
            </div>
            <div className="font-bold text-white text-sm">{node.project.title}</div>
            <p className="text-slate-300 leading-relaxed">{node.project.description}</p>
            {node.project.deliverables?.length > 0 && (
              <div className="pt-2 border-t border-slate-800/80 space-y-1">
                <span className="text-[11px] font-semibold text-slate-400">Target Deliverables:</span>
                <ul className="list-disc list-inside text-[11px] text-slate-300 space-y-0.5">
                  {node.project.deliverables.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Key Concepts Grid */}
        <div className="space-y-3">
          <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Core Learning Concepts</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {node.keyConcepts?.map((concept, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2 text-xs font-mono text-indigo-300 shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                <span>{concept}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Tasks Checklist */}
        <div className="space-y-3">
          <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Milestone Action Items</h4>
          <div className="space-y-2">
            {[
              `Complete conceptual courses & guides for ${node.keyConcepts?.[0] || 'core concepts'}`,
              `Build out milestone deliverable: ${node.project?.title || 'Hands-on practical module'}`,
              `Complete Knowledge Check Quiz to earn +${node.xpReward || 150} XP`
            ].map((task, idx) => (
              <div 
                key={idx}
                onClick={() => toggleTask(idx)}
                className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-3 cursor-pointer hover:border-slate-700 hover:bg-slate-900/90 text-xs text-slate-300 transition-all select-none"
              >
                {checkedTasks[idx] ? (
                  <CheckSquare className="h-4 w-4 text-emerald-400 shrink-0" />
                ) : (
                  <Square className="h-4 w-4 text-slate-500 shrink-0" />
                )}
                <span className={checkedTasks[idx] ? 'line-through text-slate-500' : ''}>{task}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Curated Resources */}
        <div className="space-y-3">
          <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Curated Courses, Tutorials & Docs</h4>
          <div className="space-y-2">
            {node.resources?.map((res, i) => (
              <a
                key={i}
                href={res.url}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs text-indigo-300 hover:border-indigo-500/50 hover:bg-slate-900 transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-4 w-4 text-indigo-400 group-hover:text-indigo-300" />
                  <div>
                    <span className="font-medium text-slate-200 group-hover:text-white block">{res.title}</span>
                    {res.provider && (
                      <span className="text-[10px] text-slate-400">{res.provider} {res.duration ? `• ${res.duration}` : ''}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 group-hover:text-indigo-300 font-mono">
                  <span>{res.type}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onToggleComplete(pathId, node.id, isCompleted ? 'in-progress' : 'completed')}
            className={`btn-secondary text-xs font-semibold ${isCompleted ? 'border-emerald-500/50 text-emerald-300 bg-emerald-500/10' : ''}`}
          >
            <CheckCircle2 className={`h-4 w-4 ${isCompleted ? 'text-emerald-400' : 'text-slate-400'}`} />
            <span>{isCompleted ? 'Module Completed' : 'Mark as Completed'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => { onClose(); onLaunchTutor(node); }}
              className="btn-secondary text-xs font-semibold text-cyan-300 border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/10 flex items-center gap-1.5"
            >
              <Bot className="h-4 w-4 text-cyan-400" />
              <span>Ask AI Tutor</span>
            </button>

            <button
              onClick={() => { onClose(); onStartQuiz(node); }}
              className="btn-primary text-xs font-bold flex items-center gap-1.5"
            >
              <Award className="h-4 w-4" />
              <span>Take Quiz</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
