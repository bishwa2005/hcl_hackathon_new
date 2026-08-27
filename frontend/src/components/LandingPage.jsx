import React, { useState } from 'react';
import { 
  Zap, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Bot, 
  Map, 
  Award, 
  BarChart3, 
  ShieldCheck, 
  Compass, 
  Code2, 
  Cpu, 
  Flame, 
  GraduationCap, 
  Layers, 
  Target, 
  UserPlus, 
  LogIn, 
  Check, 
  Play, 
  ChevronRight,
  TrendingUp,
  BrainCircuit,
  MessageSquareCode
} from 'lucide-react';

export default function LandingPage({ onOpenAuth, onDemoLogin }) {
  const [activePreviewTrack, setActivePreviewTrack] = useState('fullstack');

  const previewTracks = {
    fullstack: {
      title: 'Full-Stack Web & Applied AI',
      category: 'Software Engineering',
      duration: '45 Hours',
      level: 'Intermediate',
      nodes: [
        { title: 'TypeScript & Modern ES6+ Architecture', status: 'completed', xp: '+100 XP' },
        { title: 'React 19 Hooks & Server Components', status: 'completed', xp: '+150 XP' },
        { title: 'Node.js RESTful API & ORM Architecture', status: 'in-progress', xp: '+200 XP' },
        { title: 'Gemini LLM API & RAG Workflow Integration', status: 'locked', xp: '+250 XP' },
        { title: 'Production Docker & CI/CD Deployment', status: 'locked', xp: '+300 XP' }
      ]
    },
    aiml: {
      title: 'AI & Machine Learning Specialist',
      category: 'Artificial Intelligence',
      duration: '60 Hours',
      level: 'Beginner to Advanced',
      nodes: [
        { title: 'Python for Data Science & Linear Algebra', status: 'completed', xp: '+100 XP' },
        { title: 'Supervised & Unsupervised ML Algorithms', status: 'in-progress', xp: '+180 XP' },
        { title: 'Deep Learning & PyTorch Tensor Networks', status: 'locked', xp: '+220 XP' },
        { title: 'Transformer Models, Attention & LLMs', status: 'locked', xp: '+300 XP' },
        { title: 'Fine-Tuning (LoRA) & MLOps Pipeline', status: 'locked', xp: '+350 XP' }
      ]
    },
    cloud: {
      title: 'Cloud & DevOps Architecture',
      category: 'Infrastructure & SRE',
      duration: '40 Hours',
      level: 'Intermediate',
      nodes: [
        { title: 'Linux Systems & Shell Automation', status: 'completed', xp: '+100 XP' },
        { title: 'Docker Containerization & Multi-Stage Builds', status: 'in-progress', xp: '+160 XP' },
        { title: 'Kubernetes Cluster Orchestration & Helm', status: 'locked', xp: '+240 XP' },
        { title: 'Terraform Infrastructure as Code (IaC)', status: 'locked', xp: '+280 XP' },
        { title: 'AWS Cloud Observability & Security SRE', status: 'locked', xp: '+320 XP' }
      ]
    },
    cyber: {
      title: 'Cybersecurity & Threat Defense',
      category: 'Information Security',
      duration: '50 Hours',
      level: 'Beginner to Advanced',
      nodes: [
        { title: 'Network Protocols & Packet Analysis (Wireshark)', status: 'completed', xp: '+120 XP' },
        { title: 'OWASP Top 10 Web Application Security', status: 'in-progress', xp: '+190 XP' },
        { title: 'Cryptographic Protocols & PKI Infrastructure', status: 'locked', xp: '+250 XP' },
        { title: 'Penetration Testing & Red Team Strategies', status: 'locked', xp: '+300 XP' },
        { title: 'SOC Incident Response & Threat Hunting', status: 'locked', xp: '+350 XP' }
      ]
    }
  };

  const features = [
    {
      icon: Map,
      color: 'from-indigo-500 to-indigo-600',
      title: 'Adaptive DAG Roadmaps',
      description: 'Dynamic non-linear learning graphs that automatically adjust node status and difficulty as you pass assessments.'
    },
    {
      icon: Bot,
      color: 'from-cyan-500 to-cyan-600',
      title: '24/7 Contextual AI Tutor',
      description: 'Grounded in your exact curriculum topic. Ask tricky architectural questions and get instant, tailored code breakdowns.'
    },
    {
      icon: Target,
      color: 'from-emerald-500 to-emerald-600',
      title: 'Adaptive Quizzes & Gap Analysis',
      description: 'Knowledge checks designed to test deep understanding with instant explanations and automatic path adaptation.'
    },
    {
      icon: BarChart3,
      color: 'from-amber-500 to-amber-600',
      title: 'Real-Time Skill Radar',
      description: 'Track your competency growth visually across 6 multidimensional domains with interactive level and XP indicators.'
    },
    {
      icon: MessageSquareCode,
      color: 'from-purple-500 to-purple-600',
      title: 'Conversational Career Intake',
      description: 'Chat naturally with the intake AI to uncover your true learning goals, prior experience, and target tech roles.'
    },
    {
      icon: Award,
      color: 'from-rose-500 to-rose-600',
      title: 'Verifiable Cryptographic Credentials',
      description: 'Earn digital certificates backed by unique verification hashes upon mastering your personalized milestones.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-indigo-900/20 via-cyan-900/10 to-transparent pointer-events-none blur-3xl -z-10" />
      <div className="absolute top-40 -left-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />
      <div className="absolute top-96 -right-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />

      {/* TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-8 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group select-none">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-all duration-300 group-hover:scale-105">
              <div className="h-full w-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Zap className="h-5 w-5 text-indigo-400 fill-indigo-400/20 group-hover:text-cyan-300 transition-colors" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black font-heading bg-gradient-to-r from-white via-slate-100 to-indigo-300 bg-clip-text text-transparent tracking-tight">
                  LearnCraft <span className="text-indigo-400">AI</span>
                </h1>
                <span className="badge badge-indigo text-[10px] py-0.5 font-bold">2.0</span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">AI-Powered Career & Skill Accelerator</p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-indigo-400 transition-colors">Features</a>
            <a href="#preview" className="hover:text-indigo-400 transition-colors">Curriculum Tracks</a>
            <a href="#how-it-works" className="hover:text-indigo-400 transition-colors">How It Works</a>
          </nav>

          {/* Auth Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenAuth('signin')}
              className="text-xs sm:text-sm font-semibold text-slate-300 hover:text-white px-3.5 py-2 rounded-xl hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-all flex items-center gap-1.5"
            >
              <LogIn className="h-4 w-4 text-indigo-400" />
              <span>Sign In</span>
            </button>
            <button
              onClick={() => onOpenAuth('signup')}
              className="btn-primary text-xs sm:text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-lg shadow-indigo-600/30"
            >
              <UserPlus className="h-4 w-4" />
              <span>Get Started</span>
            </button>
          </div>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-16 sm:pb-20 text-center">
        
        {/* Glowing Announcement Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-8 animate-fade-in shadow-inner">
          <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
          <span>Next-Generation Adaptive Learning Engine • Built with Gemini AI</span>
          <ChevronRight className="h-3.5 w-3.5 text-indigo-400" />
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading tracking-tight text-white max-w-4xl mx-auto leading-[1.1] mb-6">
          Accelerate Your Tech Career with{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
            Personalized AI Roadmaps
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          From beginner to job-ready engineer. LearnCraft AI crafts dynamic skill DAGs, provides 24/7 intelligent tutoring, pinpoints knowledge gaps with smart quizzes, and awards verifiable credentials.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
          <button
            onClick={() => onOpenAuth('signup')}
            className="btn-primary w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/40 group"
          >
            <span>Create New User</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={onDemoLogin}
            className="w-full sm:w-auto px-6 py-4 rounded-xl text-base font-semibold bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-cyan-400/50 transition-all flex items-center justify-center gap-2 group backdrop-blur-md shadow-lg"
          >
            <Play className="h-4 w-4 text-cyan-400 fill-cyan-400/20 group-hover:scale-110 transition-transform" />
            <span>Try 1-Click Demo</span>
          </button>
        </div>

        {/* Feature Highlights Grid Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto text-left">
          
          {/* Card 1: Adaptive Flow */}
          <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group border-indigo-500/20 hover:border-indigo-500/40">
            <div className="h-10 w-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center mb-4 text-indigo-400">
              <Map className="h-5 w-5" />
            </div>
            <h2 className="text-base font-bold text-white mb-1.5 flex items-center gap-2">
              <span>Interactive Graph Trees</span>
              <span className="badge badge-indigo text-[9px]">DAG</span>
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Non-linear learning paths that dynamically unlock nodes as you master prerequisites and complete interactive tasks.
            </p>
          </div>

          {/* Card 2: AI Tutor */}
          <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group border-cyan-500/20 hover:border-cyan-500/40">
            <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-4 text-cyan-400">
              <Bot className="h-5 w-5" />
            </div>
            <h2 className="text-base font-bold text-white mb-1.5 flex items-center gap-2">
              <span>24/7 Contextual AI Mentor</span>
              <span className="badge badge-cyan text-[9px]">Gemini</span>
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Stuck on async code or system design? Ask the AI Tutor with instant awareness of your current node and quiz history.
            </p>
          </div>

          {/* Card 3: Verifiable Proof */}
          <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group border-emerald-500/20 hover:border-emerald-500/40">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-4 text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="text-base font-bold text-white mb-1.5 flex items-center gap-2">
              <span>Cryptographic Proof</span>
              <span className="badge badge-emerald text-[9px]">Verified</span>
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Earn shareable, tamper-proof completion certificates generated with SHA-256 verification hashes for your portfolio.
            </p>
          </div>

        </div>

      </section>

      {/* STATS STRIP */}
      <section className="border-y border-slate-800/80 bg-slate-950/60 backdrop-blur-md py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            
            <div className="p-4">
              <div className="text-3xl sm:text-4xl font-black font-heading text-indigo-400 mb-1">10,000+</div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">Custom Trajectories Built</div>
            </div>

            <div className="p-4">
              <div className="text-3xl sm:text-4xl font-black font-heading text-cyan-400 mb-1">98.4%</div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">Skill Mastery Pass Rate</div>
            </div>

            <div className="p-4">
              <div className="text-3xl sm:text-4xl font-black font-heading text-emerald-400 mb-1">&lt; 3.2s</div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">AI Curriculum Generation</div>
            </div>

            <div className="p-4">
              <div className="text-3xl sm:text-4xl font-black font-heading text-amber-400 mb-1">100%</div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">Adaptive & Self-Paced</div>
            </div>

          </div>
        </div>
      </section>

      {/* INTERACTIVE TRACK PREVIEW PLAYGROUND */}
      <section id="preview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="badge badge-cyan text-xs py-1 mb-3">Live Interactive Preview</span>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight mb-4">
            Curated High-Impact Career Pathways
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Select a career track below to see how our AI decomposes complex domains into structured, rewarding milestone graphs.
          </p>
        </div>

        {/* Track Selection Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {Object.entries({
            fullstack: 'Full-Stack Web & AI',
            aiml: 'AI & Machine Learning',
            cloud: 'Cloud & DevOps SRE',
            cyber: 'Cybersecurity Defense'
          }).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActivePreviewTrack(key)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activePreviewTrack === key
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/30 scale-105'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Interactive Track Preview Box */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border-indigo-500/30 max-w-4xl mx-auto">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800/80 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-xl font-bold text-white font-heading">
                  {previewTracks[activePreviewTrack].title}
                </h3>
                <span className="badge badge-indigo text-[10px]">
                  {previewTracks[activePreviewTrack].category}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Estimated Commitment: <span className="text-indigo-300 font-semibold">{previewTracks[activePreviewTrack].duration}</span> • Level: <span className="text-cyan-300 font-semibold">{previewTracks[activePreviewTrack].level}</span>
              </p>
            </div>

            <button
              onClick={() => onOpenAuth('signup')}
              className="btn-primary text-xs font-bold px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/30 self-start sm:self-auto"
            >
              <span>Enroll in Trajectory</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Node Progression List */}
          <div className="mt-6 space-y-3">
            {previewTracks[activePreviewTrack].nodes.map((node, index) => {
              const isCompleted = node.status === 'completed';
              const isInProgress = node.status === 'in-progress';
              const isLocked = node.status === 'locked';

              return (
                <div
                  key={index}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                    isCompleted
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-100'
                      : isInProgress
                      ? 'bg-indigo-950/40 border-indigo-500/50 text-indigo-100 shadow-sm shadow-indigo-500/10'
                      : 'bg-slate-950/40 border-slate-800/60 text-slate-400 opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                      isCompleted
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : isInProgress
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                        : 'bg-slate-800 text-slate-500'
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">
                        {node.title}
                      </div>
                      <div className="text-[11px] text-slate-400 capitalize">
                        Status: <span className={isCompleted ? 'text-emerald-400' : isInProgress ? 'text-cyan-400' : 'text-slate-500'}>{node.status}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-indigo-300 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800">
                      {node.xp}
                    </span>
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    ) : isInProgress ? (
                      <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-ping" />
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CORE INNOVATION PILLARS */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/80">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge badge-indigo text-xs py-1 mb-3">Engineered for Excellence</span>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight mb-4">
            Everything You Need to Master Modern Engineering
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Combining state-of-the-art Large Language Models with proven pedagogical graph methodologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-7 rounded-2xl border-slate-800 hover:border-indigo-500/40 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className={`h-12 w-12 rounded-xl bg-gradient-to-tr ${feature.color} p-0.5 shadow-lg mb-5 flex items-center justify-center`}>
                  <div className="h-full w-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                    <Icon className="h-6 w-6 text-white group-hover:scale-110 transition-transform" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 font-heading">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/80">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="badge badge-emerald text-xs py-1 mb-3">Simple 4-Step Journey</span>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight mb-4">
            How LearnCraft AI Propels Your Growth
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            A frictionless learning loop that turns ambitious goals into verified milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="glass-panel p-6 rounded-2xl border-slate-800 relative">
            <div className="h-8 w-8 rounded-full bg-indigo-500/20 text-indigo-400 font-bold flex items-center justify-center text-sm mb-4 border border-indigo-500/40">
              1
            </div>
            <h3 className="text-base font-bold text-white mb-2">Create Account & Goal</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Sign up, choose your dream role (e.g. AI Specialist), experience tier, and learning preferences.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border-slate-800 relative">
            <div className="h-8 w-8 rounded-full bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center text-sm mb-4 border border-cyan-500/40">
              2
            </div>
            <h3 className="text-base font-bold text-white mb-2">AI Synthesizes Graph</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Our AI analyzes prerequisites and compiles a tailored DAG roadmap with curated resources and XP milestones.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border-slate-800 relative">
            <div className="h-8 w-8 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center text-sm mb-4 border border-emerald-500/40">
              3
            </div>
            <h3 className="text-base font-bold text-white mb-2">Learn & Ace Assessments</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Study concepts, ask the AI Tutor for real-time clarification, and validate knowledge via adaptive quizzes.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border-slate-800 relative">
            <div className="h-8 w-8 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center text-sm mb-4 border border-amber-500/40">
              4
            </div>
            <h3 className="text-base font-bold text-white mb-2">Earn Verified Certificate</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Level up, build your multi-dimensional skill radar, and generate cryptographic certificates for your resume.
            </p>
          </div>

        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative rounded-3xl bg-gradient-to-r from-indigo-900/60 via-slate-900 to-indigo-950/80 border border-indigo-500/40 p-8 sm:p-14 text-center overflow-hidden shadow-2xl shadow-indigo-950/50">
          
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="badge badge-indigo text-xs py-1 mb-4">Start In Seconds</span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight mb-4">
              Ready to Accelerate Your Career Trajectory?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mb-8">
              Join thousands of engineers mastering full-stack architectures, generative AI, and cloud technologies.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => onOpenAuth('signup')}
                className="btn-primary w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold flex items-center justify-center gap-2 shadow-xl shadow-indigo-600/40"
              >
                <UserPlus className="h-5 w-5" />
                <span>Create Free User Account</span>
              </button>
              
              <button
                onClick={() => onOpenAuth('signin')}
                className="w-full sm:w-auto px-6 py-4 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-slate-600 transition-all flex items-center justify-center gap-2"
              >
                <LogIn className="h-4 w-4 text-indigo-400" />
                <span>Sign In to Existing Account</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-900/90 bg-slate-950/90 backdrop-blur-md py-8 px-4 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-200">LearnCraft AI</span>
            <span>© 2026</span>
            <span className="text-slate-600">•</span>
            <span>Next-Gen Career & Skill Accelerator</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-[11px] font-mono">
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-indigo-300">React 18 + Vite</span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-300">Tailwind CSS</span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-emerald-300">Gemini AI</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
