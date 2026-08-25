import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, User, CheckCircle2, Clock, Target, Compass, BookOpen, ArrowRight, Loader2, RefreshCw } from 'lucide-react';
import { sendIntakeMessage, generateAIPath } from '../api';

const QUICK_STARTS = [
  "I'm a beginner with 8 hours/week wanting to become a Full-Stack AI Engineer.",
  "I know JavaScript and React, and want to master Cloud Backend & Kubernetes.",
  "I want to break into Data Science & Machine Learning with Python in 6 months.",
  "I want a hands-on project path for Generative AI, RAG & LLM agent development."
];

export default function ConversationalIntake({ onPathGenerated, setActiveTab }) {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "👋 Hi! I'm your **Personalized AI Career & Learning Architect**.\n\nTell me about your learning goals, current background, available weekly time, and preferred style (e.g., hands-on projects, videos, or deep docs). I'll analyze your skill gaps and synthesize a structured, milestone-driven roadmap with curated courses, practical portfolio deliverables, and prerequisites.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isGeneratingPath, setIsGeneratingPath] = useState(false);
  const [extractedProfile, setExtractedProfile] = useState({
    targetRole: 'Full-Stack AI Engineer',
    currentLevel: 'Beginner',
    weeklyHours: 8,
    learningStyle: 'Hands-on Projects',
    focusArea: 'Generative AI & Modern Web',
    identifiedSkillGaps: ['Production AI APIs', 'System Design', 'Asynchronous Pipelines'],
    readyToGenerate: true
  });

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend) => {
    const query = textToSend || inputText;
    if (!query.trim() || isTyping) return;

    const userMsg = {
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const res = await sendIntakeMessage({
        message: query,
        chatHistory: messages.map(m => ({ role: m.sender, content: m.text })),
        currentProfile: extractedProfile
      });

      if (res.success) {
        if (res.extractedProfile) {
          setExtractedProfile(prev => ({ ...prev, ...res.extractedProfile }));
        }

        const aiMsg = {
          sender: 'ai',
          text: res.replyMessage || "I've updated your profile! You can now generate your customized learning roadmap.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, aiMsg]);
      }
    } catch (err) {
      console.error("Intake chat error:", err);
      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: "I analyzed your input and updated your target parameters. When you're ready, click 'Generate My Personalized Path' below!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleGeneratePath = async () => {
    setIsGeneratingPath(true);
    try {
      const res = await generateAIPath({
        targetRole: extractedProfile.targetRole,
        currentLevel: extractedProfile.currentLevel,
        weeklyHours: extractedProfile.weeklyHours,
        focusArea: extractedProfile.focusArea,
        learningStyle: extractedProfile.learningStyle,
        currentSkills: extractedProfile.identifiedSkillGaps || []
      });

      if (res.success && res.path) {
        onPathGenerated(res.path);
        setActiveTab('roadmap');
      }
    } catch (err) {
      console.error("Path generation failed:", err);
    } finally {
      setIsGeneratingPath(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* Left Chat Window (8 cols) */}
      <div className="lg:col-span-8 glass-panel-glow flex flex-col h-[700px] border border-slate-800/80 rounded-2xl overflow-hidden bg-slate-950/80">
        
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-800/80 bg-slate-900/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/20">
              <div className="h-full w-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Bot className="h-5 w-5 text-indigo-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading font-bold text-white text-base">Conversational Goal Discovery</h3>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300">
                  AI Intake Engine
                </span>
              </div>
              <p className="text-xs text-slate-400">Natural language profiling, skill gap diagnosis & prerequisite mapping</p>
            </div>
          </div>

          <button
            onClick={() => setMessages([messages[0]])}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors text-xs flex items-center gap-1.5"
            title="Reset Conversation"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'ai' && (
                <div className="h-8 w-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center shrink-0 mt-1">
                  <Bot className="h-4 w-4 text-indigo-400" />
                </div>
              )}

              <div className={`max-w-[82%] rounded-2xl p-4 text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-tr-none shadow-lg shadow-indigo-600/20'
                  : 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none'
              }`}>
                <div className="whitespace-pre-line prose prose-invert max-w-none prose-p:my-1 prose-headings:text-indigo-300">
                  {msg.text}
                </div>
                <span className={`block text-[10px] mt-2 font-mono ${msg.sender === 'user' ? 'text-indigo-200/70 text-right' : 'text-slate-500'}`}>
                  {msg.timestamp}
                </span>
              </div>

              {msg.sender === 'user' && (
                <div className="h-8 w-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center shrink-0 mt-1">
                  <User className="h-4 w-4 text-blue-400" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 items-center text-slate-400 text-xs">
              <div className="h-8 w-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
                <Bot className="h-4 w-4 text-indigo-400 animate-pulse" />
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl px-4 py-3 flex items-center gap-2 text-indigo-300">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Analyzing background & calibrating skill gaps...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick Suggestion Prompts */}
        <div className="p-3 bg-slate-900/40 border-t border-slate-800/60 flex items-center gap-2 overflow-x-auto text-xs scrollbar-none">
          <span className="text-[11px] font-semibold text-slate-400 shrink-0 flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-amber-400" /> Suggestions:
          </span>
          {QUICK_STARTS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="px-3 py-1.5 rounded-full bg-slate-800/80 hover:bg-indigo-600/30 border border-slate-700/80 hover:border-indigo-500/50 text-slate-300 hover:text-white whitespace-nowrap transition-all text-[11px]"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="p-3 bg-slate-950 border-t border-slate-800/80 flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Describe your goals, experience, weekly hours, or ask anything..."
            className="flex-1 bg-slate-900/90 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="btn-primary px-5 py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 font-bold"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>

      {/* Right Extracted Profile Summary Card (4 cols) */}
      <div className="lg:col-span-4 space-y-6">
        
        <div className="glass-panel-glow p-6 rounded-2xl border border-slate-800/80 bg-slate-950/80 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-cyan-400" />
              <h4 className="font-heading font-bold text-white text-base">Live Profile Synthesis</h4>
            </div>
            <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/50 border border-emerald-800/60 px-2.5 py-0.5 rounded-full">
              <CheckCircle2 className="h-3 w-3" /> Real-time
            </span>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <span className="text-slate-400 font-semibold block mb-1">Target Career Role</span>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 font-bold text-indigo-300 text-sm flex items-center gap-2">
                <Target className="h-4 w-4 text-indigo-400" />
                <span>{extractedProfile.targetRole}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-slate-400 font-semibold block mb-1">Experience Baseline</span>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 font-medium text-slate-200">
                  {extractedProfile.currentLevel}
                </div>
              </div>

              <div>
                <span className="text-slate-400 font-semibold block mb-1">Weekly Time</span>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 font-medium text-slate-200 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{extractedProfile.weeklyHours} hrs / week</span>
                </div>
              </div>
            </div>

            <div>
              <span className="text-slate-400 font-semibold block mb-1">Learning Style Preference</span>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 font-medium text-cyan-300 flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-cyan-400" />
                <span>{extractedProfile.learningStyle}</span>
              </div>
            </div>

            <div>
              <span className="text-slate-400 font-semibold block mb-1">Focus Domain</span>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 font-medium text-slate-300">
                {extractedProfile.focusArea}
              </div>
            </div>

            {extractedProfile.identifiedSkillGaps?.length > 0 && (
              <div>
                <span className="text-slate-400 font-semibold block mb-1.5">Target Skill Gaps to Bridge</span>
                <div className="flex flex-wrap gap-1.5">
                  {extractedProfile.identifiedSkillGaps.map((gap, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-indigo-950/60 border border-indigo-700/50 text-indigo-300 text-[11px]">
                      {gap}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-800">
            <button
              onClick={handleGeneratePath}
              disabled={isGeneratingPath || !extractedProfile.targetRole}
              className="w-full btn-primary py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 text-sm shadow-xl shadow-indigo-600/30"
            >
              {isGeneratingPath ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Generating Intelligent Roadmap...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-amber-300" />
                  <span>Generate My Personalized Path</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
            <p className="text-[11px] text-center text-slate-500 mt-2">
              Synthesizes phases, milestones, prerequisite chains & portfolio projects
            </p>
          </div>
        </div>

        {/* Why AI Recommender Card */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-slate-900/60 to-slate-950 border border-indigo-900/40 space-y-2.5 text-xs text-slate-300">
          <div className="font-bold font-heading text-white flex items-center gap-2 text-sm">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>How the Recommender Works</span>
          </div>
          <p className="text-slate-400 leading-relaxed">
            Unlike static course catalogs, LearnCraft AI continuously analyzes your background, isolates high-leverage skill gaps, models prerequisite chains, and creates sequenced milestone paths with project proof-of-work.
          </p>
        </div>

      </div>

    </div>
  );
}
