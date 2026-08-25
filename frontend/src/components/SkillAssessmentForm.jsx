import React, { useState } from 'react';
import { Sparkles, Target, Clock, Brain, Check, ArrowRight, Loader2, BookOpen, MessageSquare, Sliders, Layers } from 'lucide-react';
import { generateAIPath } from '../api';
import ConversationalIntake from './ConversationalIntake';

export default function SkillAssessmentForm({ onPathGenerated, setActiveTab }) {
  const [mode, setMode] = useState('conversational'); // 'conversational' | 'structured'

  // Structured Form States
  const [targetRole, setTargetRole] = useState('Full-Stack Engineering & AI');
  const [customRole, setCustomRole] = useState('');
  const [currentLevel, setCurrentLevel] = useState('Beginner');
  const [weeklyHours, setWeeklyHours] = useState(8);
  const [learningStyle, setLearningStyle] = useState('Hands-on Projects');
  const [focusArea, setFocusArea] = useState('Modern Web Apps & LLM APIs');
  const [selectedSkills, setSelectedSkills] = useState(['JavaScript', 'HTML/CSS']);
  const [priorCourses, setPriorCourses] = useState('Intro to Programming, Basic Web Development');
  const [isGenerating, setIsGenerating] = useState(false);

  const predefinedRoles = [
    { title: 'Full-Stack Engineering & AI', desc: 'React, Node.js, Next.js & LLM Integrations' },
    { title: 'AI & ML Specialist', desc: 'Python, PyTorch, Embeddings, RAG & LLMs' },
    { title: 'Cloud Architecture & DevOps', desc: 'AWS/GCP, Docker, Kubernetes & CI/CD Pipelines' },
    { title: 'Cybersecurity & Ethical Hacking', desc: 'Network Security, Pentesting & OWASP' },
    { title: 'Data Science & Analytics', desc: 'Pandas, SQL, Statistics & Predictive Modeling' },
    { title: 'Custom AI Trajectory', desc: 'Specify custom niche role or specialized topic' }
  ];

  const learningStyles = [
    { title: 'Hands-on Projects', desc: 'Build functional portfolio apps and repositories' },
    { title: 'Visual & Video', desc: 'Curated video breakdowns and visual walkthroughs' },
    { title: 'Deep Theory & Docs', desc: 'Comprehensive documentation & deep architectural reading' },
    { title: 'Fast-track Bootcamp', desc: 'High-density accelerated milestone roadmap' }
  ];

  const skillOptions = [
    'JavaScript / TypeScript', 'Python', 'React / Next.js', 'Node.js / Express',
    'SQL / Databases', 'Docker & Kubernetes', 'Machine Learning', 'Git & CI/CD',
    'Cloud (AWS/GCP)', 'REST & GraphQL APIs', 'Security Fundamentals', 'Prompt Engineering'
  ];

  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsGenerating(true);

    const finalRole = targetRole === 'Custom AI Trajectory' ? (customRole || 'AI Specialist') : targetRole;

    try {
      const result = await generateAIPath({
        targetRole: finalRole,
        currentLevel,
        weeklyHours,
        focusArea,
        learningStyle,
        currentSkills: selectedSkills,
        priorCourses: priorCourses.split(',').map(s => s.trim()).filter(Boolean)
      });

      if (result.success && result.path) {
        onPathGenerated(result.path);
        setActiveTab('roadmap');
      }
    } catch (err) {
      console.error("Path generation failed:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold shadow-sm">
          <Brain className="h-4 w-4 text-indigo-400" />
          <span>Intelligent Learning Path Profiler</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
          Personalized <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">AI Learning Path Recommender</span>
        </h2>
        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Discover customized roadmaps with prerequisites, curated courses, portfolio deliverables, and explainable AI recommendations.
        </p>

        {/* Mode Switcher Toggle */}
        <div className="pt-4 flex justify-center">
          <div className="p-1 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-1 shadow-inner">
            <button
              onClick={() => setMode('conversational')}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                mode === 'conversational'
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              <span>AI Conversational Discovery</span>
            </button>
            <button
              onClick={() => setMode('structured')}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                mode === 'structured'
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sliders className="h-4 w-4" />
              <span>Structured Profiler & Parameters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mode 1: Conversational AI Intake */}
      {mode === 'conversational' && (
        <ConversationalIntake
          onPathGenerated={onPathGenerated}
          setActiveTab={setActiveTab}
        />
      )}

      {/* Mode 2: Structured Form */}
      {mode === 'structured' && (
        <form onSubmit={handleSubmit} className="glass-panel-glow p-6 sm:p-8 space-y-8 border border-slate-800/80 rounded-2xl bg-slate-950/80">
          
          {/* Step 1: Target Role */}
          <div className="space-y-4">
            <label className="flex items-center gap-2 text-sm font-bold text-white font-heading">
              <Target className="h-4 w-4 text-indigo-400" />
              <span>1. What is your primary career aspiration?</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {predefinedRoles.map((roleObj) => {
                const isSelected = targetRole === roleObj.title;
                return (
                  <div
                    key={roleObj.title}
                    onClick={() => setTargetRole(roleObj.title)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-200 flex flex-col justify-between gap-2 ${
                      isSelected
                        ? 'bg-indigo-600/25 border-indigo-500 text-white shadow-lg shadow-indigo-600/20 ring-1 ring-indigo-500/50'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900/90'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm font-heading">{roleObj.title}</div>
                      <div className="text-xs text-slate-400 mt-1">{roleObj.desc}</div>
                    </div>
                    {isSelected && (
                      <div className="flex items-center gap-1 text-[11px] font-bold text-indigo-400 mt-1">
                        <Check className="h-3.5 w-3.5" /> Selected
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {targetRole === 'Custom AI Trajectory' && (
              <div className="mt-3">
                <input
                  type="text"
                  value={customRole}
                  onChange={(e) => setCustomRole(e.target.value)}
                  placeholder="e.g. Autonomous Robotics Vision Engineer"
                  className="w-full p-3.5 rounded-xl bg-slate-900 border border-indigo-500/50 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>
            )}
          </div>

          {/* Step 2: Learning Style & Experience Level */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-bold text-white font-heading">
                <BookOpen className="h-4 w-4 text-cyan-400" />
                <span>2. Preferred Learning Style</span>
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {learningStyles.map((style) => (
                  <button
                    type="button"
                    key={style.title}
                    onClick={() => setLearningStyle(style.title)}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                      learningStyle === style.title
                        ? 'bg-cyan-950/40 border-cyan-500 text-cyan-300 ring-1 ring-cyan-500/30'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-900'
                    }`}
                  >
                    <div className="font-bold text-slate-200">{style.title}</div>
                    <div className="text-[10px] text-slate-400 mt-1">{style.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-bold text-white font-heading">
                <Layers className="h-4 w-4 text-indigo-400" />
                <span>3. Current Proficiency Level</span>
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                  <button
                    type="button"
                    key={lvl}
                    onClick={() => setCurrentLevel(lvl)}
                    className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all ${
                      currentLevel === lvl
                        ? 'bg-indigo-600/30 border-indigo-500 text-white shadow-md shadow-indigo-600/20'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-900'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>

              <div className="pt-2">
                <div className="flex items-center justify-between text-xs text-slate-300 font-bold mb-2">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-cyan-400" /> Weekly Time Commitment:
                  </span>
                  <span className="text-cyan-400 font-mono text-sm">{weeklyHours} hrs / week</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="35"
                  step="1"
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(parseInt(e.target.value, 10))}
                  className="w-full accent-indigo-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>
            </div>

          </div>

          {/* Step 4: Existing Skills & Prior Completed Courses */}
          <div className="space-y-4">
            <label className="flex items-center gap-2 text-sm font-bold text-white font-heading">
              <Brain className="h-4 w-4 text-indigo-400" />
              <span>4. Current Competencies & Prior Courses</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {skillOptions.map((skill) => {
                const isSelected = selectedSkills.includes(skill);
                return (
                  <button
                    type="button"
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300 shadow-sm'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-300'
                    }`}
                  >
                    {isSelected && <Check className="h-3 w-3" />}
                    <span>{skill}</span>
                  </button>
                );
              })}
            </div>

            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1.5">
                Completed Courses, Certifications, or Prior Projects (optional)
              </label>
              <input
                type="text"
                value={priorCourses}
                onChange={(e) => setPriorCourses(e.target.value)}
                placeholder="e.g. CS50 Python, FreeCodeCamp Responsive Web, Coursera ML"
                className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-slate-800">
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full btn-primary py-4 rounded-xl font-bold flex items-center justify-center gap-2 text-base shadow-xl shadow-indigo-600/30"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Synthesizing Personalized Roadmap...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5 text-amber-300" />
                  <span>Generate Personalized Learning Path</span>
                  <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>
          </div>

        </form>
      )}

    </div>
  );
}
