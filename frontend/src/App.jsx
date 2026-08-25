import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import DashboardOverview from './components/DashboardOverview';
import SkillAssessmentForm from './components/SkillAssessmentForm';
import RoadmapVisualizer from './components/RoadmapVisualizer';
import NodeDetailModal from './components/NodeDetailModal';
import AITutorChat from './components/AITutorChat';
import QuizModal from './components/QuizModal';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import CertificateView from './components/CertificateView';
import { fetchPaths, fetchUserProfile, updateNodeStatus } from './api';
import { Zap, Loader2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [paths, setPaths] = useState([]);
  const [activePath, setActivePath] = useState(null);
  const [activeNodeModal, setActiveNodeModal] = useState(null);
  const [activeQuizNode, setActiveQuizNode] = useState(null);
  const [tutorContextNode, setTutorContextNode] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setIsLoading(true);
    try {
      const [userRes, pathsRes] = await Promise.all([
        fetchUserProfile(),
        fetchPaths()
      ]);

      if (userRes.success) setUser(userRes.user);
      if (pathsRes.success && pathsRes.paths) {
        setPaths(pathsRes.paths);
        setActivePath(pathsRes.paths[0]);
      }
    } catch (err) {
      console.error("Error loading application data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleComplete = async (pathId, nodeId, newStatus) => {
    try {
      const res = await updateNodeStatus(pathId, nodeId, newStatus);
      if (res.success) {
        setUser(res.user);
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

  if (isLoading) {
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
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} user={user} />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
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
            onCertificateCreated={(updatedUser) => setUser(updatedUser)}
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
            loadInitialData(); // reload path progress
          }}
        />
      )}

    </div>
  );
}
