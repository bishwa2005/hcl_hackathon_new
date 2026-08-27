import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import AuthModal from './components/AuthModal';
import Navbar from './components/Navbar';
import DashboardOverview from './components/DashboardOverview';
import SkillAssessmentForm from './components/SkillAssessmentForm';
import RoadmapVisualizer from './components/RoadmapVisualizer';
import NodeDetailModal from './components/NodeDetailModal';
import AITutorChat from './components/AITutorChat';
import QuizModal from './components/QuizModal';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import CertificateView from './components/CertificateView';
import { fetchPaths, fetchUserProfile, updateNodeStatus, demoLogin } from './api';
import { Zap, Loader2, ArrowRight, Home } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('learncraft_user');
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  });

  const [viewMode, setViewMode] = useState(() => {
    const stored = localStorage.getItem('learncraft_user');
    return stored ? 'app' : 'landing';
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [paths, setPaths] = useState([]);
  const [activePath, setActivePath] = useState(null);
  const [activeNodeModal, setActiveNodeModal] = useState(null);
  const [activeQuizNode, setActiveQuizNode] = useState(null);
  const [tutorContextNode, setTutorContextNode] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Auth Modal State
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('signin');

  useEffect(() => {
    if (user) {
      loadUserData(user.id);
    }
  }, [user?.id]);

  const loadUserData = async (userId) => {
    setIsLoading(true);
    try {
      const [userRes, pathsRes] = await Promise.all([
        fetchUserProfile(userId),
        fetchPaths(userId)
      ]);

      if (userRes.success && userRes.user) {
        setUser(userRes.user);
        localStorage.setItem('learncraft_user', JSON.stringify(userRes.user));
      }
      
      if (pathsRes.success && pathsRes.paths) {
        setPaths(pathsRes.paths);
        if (pathsRes.paths.length > 0) {
          setActivePath(pathsRes.paths[0]);
        } else {
          setActivePath(null);
        }
      }
    } catch (err) {
      console.error("Error loading user data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAuthSuccess = (authenticatedUser) => {
    setUser(authenticatedUser);
    localStorage.setItem('learncraft_user', JSON.stringify(authenticatedUser));
    setViewMode('app');
    setActiveTab('dashboard');
    loadUserData(authenticatedUser.id);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('learncraft_user');
    setPaths([]);
    setActivePath(null);
    setViewMode('landing');
  };

  const handleOpenAuth = (mode = 'signin') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleDemoLogin = async () => {
    try {
      setIsLoading(true);
      const res = await demoLogin();
      if (res.success && res.user) {
        handleAuthSuccess(res.user);
      }
    } catch (err) {
      console.error("Demo login error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleComplete = async (pathId, nodeId, newStatus) => {
    try {
      const res = await updateNodeStatus(pathId, nodeId, newStatus);
      if (res.success) {
        if (res.user) {
          setUser(res.user);
          localStorage.setItem('learncraft_user', JSON.stringify(res.user));
        }
        setPaths(prev => prev.map(p => p.id === pathId ? res.path : p));
        if (activePath?.id === pathId) setActivePath(res.path);
        if (activeNodeModal?.id === nodeId) setActiveNodeModal(res.node);
      }
    } catch (err) {
      console.error("Failed to update node status:", err);
    }
  };

  const handlePathGenerated = (newPath) => {
    setPaths(prev => [newPath, ...prev]);
    setActivePath(newPath);
  };

  const handlePathAdapted = (adaptedPath) => {
    setPaths(prev => prev.map(p => p.id === adaptedPath.id ? adaptedPath : p));
    setActivePath(adaptedPath);
  };

  // If on Landing Page mode
  if (viewMode === 'landing') {
    return (
      <>
        {/* If user is logged in but browsing landing page, show return to workspace banner */}
        {user && (
          <div className="bg-indigo-600 text-white px-4 py-2 text-xs font-semibold flex items-center justify-between shadow-md">
            <span>Logged in as <strong>{user.name}</strong> ({user.title})</span>
            <button
              onClick={() => setViewMode('app')}
              className="bg-slate-950/40 hover:bg-slate-950/70 px-3 py-1 rounded-lg flex items-center gap-1.5 transition-all text-xs"
            >
              <span>Back to Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <LandingPage
          onOpenAuth={handleOpenAuth}
          onDemoLogin={handleDemoLogin}
        />

        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          initialMode={authModalMode}
          onAuthSuccess={handleAuthSuccess}
        />
      </>
    );
  }

  // Loading Screen for app mode
  if (isLoading && !user) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center space-y-5 p-4">
        <div className="relative">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-0.5 shadow-2xl shadow-indigo-500/30 animate-pulse">
            <div className="h-full w-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Zap className="h-8 w-8 text-indigo-400 fill-indigo-400/20" />
            </div>
          </div>
        </div>
        <div className="text-center space-y-1">
          <div className="text-base font-bold font-heading text-white">Initializing LearnCraft AI Platform</div>
          <div className="text-xs text-slate-400 flex items-center justify-center gap-2">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-400" />
            <span>Loading personalized career trajectories & analytics...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
      
      {/* Navigation Header */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={user}
        onLogout={handleLogout}
        onOpenAuth={handleOpenAuth}
        onGoLanding={() => setViewMode('landing')}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        
        {/* Welcome prompt for brand new user with no paths yet */}
        {paths.length === 0 && !isLoading && activeTab === 'dashboard' && (
          <div className="mb-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-indigo-950/80 via-slate-900 to-slate-900 border border-indigo-500/40 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 animate-fade-in">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
                <span>Welcome, {user?.name || 'Learner'}! 🎉</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
                Ready to architect your personalized career roadmap?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                You're enrolled for <strong>{user?.targetRole || user?.title}</strong>. Launch the AI Generator or conversational intake to synthesize your first milestone graph.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('generator')}
              className="btn-primary whitespace-nowrap px-5 py-3 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/30"
            >
              <span>Generate First AI Roadmap</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <DashboardOverview
            user={user}
            paths={paths}
            activePath={activePath}
            setActivePath={setActivePath}
            setActiveTab={setActiveTab}
            onOpenNodeModal={(node) => setActiveNodeModal(node)}
          />
        )}

        {activeTab === 'generator' && (
          <SkillAssessmentForm
            onPathGenerated={handlePathGenerated}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'roadmap' && (
          <RoadmapVisualizer
            path={activePath}
            onOpenNodeModal={(node) => setActiveNodeModal(node)}
            onOpenQuiz={(node) => setActiveQuizNode(node)}
            onOpenTutor={(node) => { setTutorContextNode(node); setActiveTab('tutor'); }}
            onPathAdapted={handlePathAdapted}
          />
        )}

        {activeTab === 'tutor' && (
          <AITutorChat contextNode={tutorContextNode || activePath?.nodes?.[0]} />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsDashboard user={user} />
        )}

        {activeTab === 'certificates' && (
          <CertificateView
            user={user}
            activePath={activePath}
            onCertificateCreated={(updatedUser) => {
              setUser(updatedUser);
              localStorage.setItem('learncraft_user', JSON.stringify(updatedUser));
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900/90 bg-slate-950/90 backdrop-blur-md py-6 px-4 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-200">LearnCraft AI</span>
            <span>© 2026</span>
            <span className="text-slate-600">•</span>
            <span>Next-Gen Career & Skill Accelerator</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-[11px] font-mono">
            <button
              onClick={() => setViewMode('landing')}
              className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              Landing Page
            </button>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-indigo-300">React 18 + Vite</span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-300">Tailwind CSS v3</span>
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-emerald-300">Gemini AI</span>
          </div>
        </div>
      </footer>

      {/* Node Detail Modal */}
      {activeNodeModal && (
        <NodeDetailModal
          node={activeNodeModal}
          pathId={activePath?.id}
          onClose={() => setActiveNodeModal(null)}
          onToggleComplete={handleToggleComplete}
          onLaunchTutor={(node) => { setTutorContextNode(node); setActiveTab('tutor'); }}
          onStartQuiz={(node) => setActiveQuizNode(node)}
        />
      )}

      {/* Quiz Evaluation Modal */}
      {activeQuizNode && (
        <QuizModal
          node={activeQuizNode}
          pathId={activePath?.id}
          onClose={() => setActiveQuizNode(null)}
          onQuizPassed={(updatedUser) => {
            setUser(updatedUser);
            localStorage.setItem('learncraft_user', JSON.stringify(updatedUser));
            loadUserData(updatedUser.id);
          }}
        />
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
        onAuthSuccess={handleAuthSuccess}
      />

    </div>
  );
}
