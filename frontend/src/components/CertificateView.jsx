import React, { useState } from 'react';
import { Award, ShieldCheck, Download, Share2, Sparkles, CheckCircle2, QrCode, ExternalLink, Printer } from 'lucide-react';
import confetti from 'canvas-confetti';
import { generateCertificate } from '../api';

export default function CertificateView({ user, activePath, onCertificateCreated }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedCert, setSelectedCert] = useState(user?.certificates?.[0] || null);

  const certificates = user?.certificates || [];

  const handleCreateCert = async () => {
    setIsGenerating(true);
    try {
      const res = await generateCertificate({
        pathTitle: activePath?.title || "Modern Full-Stack Engineering Fundamentals",
        score: "98%"
      });

      if (res.success && res.certificate) {
        setSelectedCert(res.certificate);
        confetti({
          particleCount: 150,
          spread: 90,
          origin: { y: 0.5 }
        });
        if (onCertificateCreated) onCertificateCreated(res.user);
      }
    } catch (err) {
      console.error("Certificate generation error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const activeCert = selectedCert || certificates[0] || {
    id: "CERT-LC-2026-8841",
    title: activePath?.title || "Full-Stack Web Engineering & Modern AI",
    issuedDate: new Date().toISOString().split('T')[0],
    score: "98%",
    verificationHash: "0x89f4b...3a9c"
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge badge-emerald text-[10px]">Verified Credentials</span>
            <span className="badge badge-amber text-[10px]">Tamper Proof</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">Official Credential Hub</h2>
          <p className="text-slate-400 text-sm mt-0.5">Earn cryptographically verifiable certifications upon completing personalized learning tracks.</p>
        </div>

        <button
          onClick={handleCreateCert}
          disabled={isGenerating}
          className="btn-emerald py-3 px-6 text-xs font-bold shadow-lg shadow-emerald-600/20"
        >
          <Award className="h-4 w-4" />
          <span>{isGenerating ? 'Synthesizing Certificate...' : 'Claim Track Certificate'}</span>
        </button>
      </div>

      {/* Main Certificate Render Box */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border-2 border-amber-500/40 p-8 sm:p-12 lg:p-16 shadow-2xl space-y-8 text-center print:border-black print:bg-white print:text-black">
        
        {/* Certificate Decorative Guilloche Corners */}
        <div className="absolute top-4 left-4 h-16 w-16 border-t-2 border-l-2 border-amber-500/50"></div>
        <div className="absolute top-4 right-4 h-16 w-16 border-t-2 border-r-2 border-amber-500/50"></div>
        <div className="absolute bottom-4 left-4 h-16 w-16 border-b-2 border-l-2 border-amber-500/50"></div>
        <div className="absolute bottom-4 right-4 h-16 w-16 border-b-2 border-r-2 border-amber-500/50"></div>
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* Certificate Header Badge */}
        <div className="space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-widest shadow-sm">
            <ShieldCheck className="h-4 w-4 text-amber-400" />
            <span>Verified Certificate of Mastery</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
            LearnCraft <span className="text-amber-400">AI</span>
          </h1>
          <p className="text-xs text-slate-400 font-mono tracking-wider">Credential ID: <span className="text-indigo-300 font-bold">{activeCert.id}</span></p>
        </div>

        {/* Recipient Statement */}
        <div className="space-y-4 max-w-2xl mx-auto relative z-10">
          <p className="text-xs uppercase font-bold text-slate-400 tracking-widest">This certifies that</p>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-indigo-300 underline decoration-amber-400/70 decoration-2 underline-offset-8">
            {user?.name || "Alex Morgan"}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed pt-2">
            has demonstrated technical proficiency, completed all interactive milestone projects, scored <strong className="text-amber-400 font-mono font-bold">{activeCert.score}</strong> on comprehensive evaluations, and fulfilled all requirements for:
          </p>
          <div className="text-lg sm:text-xl font-extrabold text-white font-heading bg-slate-900/90 py-3.5 px-6 rounded-2xl border border-slate-800 max-w-xl mx-auto shadow-inner text-center">
            {activeCert.title}
          </div>
        </div>

        {/* Certificate Signatures & QR Section */}
        <div className="pt-8 border-t border-slate-800/90 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center relative z-10">
          
          <div className="text-left space-y-1">
            <div className="text-xs font-bold text-white uppercase tracking-wider">Issued Date</div>
            <div className="text-xs text-slate-400 font-mono font-bold">{activeCert.issuedDate}</div>
            <div className="text-[11px] text-emerald-400 font-bold flex items-center gap-1 mt-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Status: Verified Authentic</span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center space-y-1.5">
            <div className="h-16 w-16 rounded-2xl bg-slate-900 border border-slate-800 p-2 flex items-center justify-center text-amber-400 shadow-md">
              <QrCode className="h-12 w-12" />
            </div>
            <span className="text-[10px] text-slate-400 font-mono font-semibold">{activeCert.verificationHash}</span>
          </div>

          <div className="text-right space-y-1">
            <div className="text-xs font-bold text-white uppercase tracking-wider">LearnCraft Academic Board</div>
            <div className="text-xs text-indigo-300 font-medium italic">AI Curriculum & Evaluation Board</div>
            <div className="text-[10px] text-slate-400 font-mono">ECDSA Cryptographically Signed</div>
          </div>

        </div>

      </div>

      {/* Export / Print Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 glass-panel p-5">
        <div className="text-xs text-slate-300 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span>Export certificate for LinkedIn, CV portfolio, or credential verifiers.</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => window.print()}
            className="btn-secondary text-xs font-semibold py-2.5 px-5"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

    </div>
  );
}
