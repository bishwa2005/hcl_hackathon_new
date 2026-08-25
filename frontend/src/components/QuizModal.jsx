import React, { useState, useEffect } from 'react';
import { X, Award, CheckCircle2, AlertCircle, ArrowRight, RefreshCw, Trophy, Sparkles, Loader2, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { fetchQuiz, submitQuiz } from '../api';

export default function QuizModal({ node, pathId, onClose, onQuizPassed }) {
  const [quiz, setQuiz] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userAnswers, setUserAnswers] = useState({});
  const [evaluationResult, setEvaluationResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (node) {
      loadQuiz();
    }
  }, [node]);

  const loadQuiz = async () => {
    setIsLoading(true);
    try {
      const res = await fetchQuiz(node.id);
      if (res.success && res.quiz) {
        setQuiz(res.quiz);
      }
    } catch (err) {
      console.error("Failed to load quiz:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectOption = (qId, optionIdx) => {
    if (evaluationResult) return; // Prevent changing after submission
    setUserAnswers(prev => ({ ...prev, [qId]: optionIdx }));
  };

  const handleSubmitQuiz = async () => {
    setIsSubmitting(true);
    try {
      const res = await submitQuiz({
        nodeId: node.id,
        pathId,
        answers: userAnswers
      });

      if (res.success) {
        setEvaluationResult(res);
        if (res.passed) {
          confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.6 }
          });
          if (onQuizPassed) onQuizPassed(res.user);
        }
      }
    } catch (err) {
      console.error("Quiz submission error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!node) return null;

  const totalQuestions = quiz?.questions?.length || 0;
  const answeredCount = Object.keys(userAnswers).length;
  const isComplete = answeredCount === totalQuestions && totalQuestions > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl animate-fade-in">
      
      <div className="glass-panel-glow w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 relative border-amber-500/40 shadow-2xl">
        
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
            <span className="badge badge-amber text-[10px]">Knowledge Verification</span>
            <span className="text-xs text-amber-300 font-mono font-bold">+{node.xpReward || 150} XP Available</span>
          </div>
          <h2 className="text-2xl font-black font-heading text-white tracking-tight">{quiz?.title || `${node.title} Evaluation`}</h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Pass with 70% or higher to automatically complete this module and unlock the next milestone in your learning trajectory.
          </p>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="py-16 text-center space-y-3.5">
            <Loader2 className="h-9 w-9 text-amber-400 animate-spin mx-auto" />
            <p className="text-xs text-slate-400 font-medium">Generative AI is crafting questions for this node...</p>
          </div>
        ) : evaluationResult ? (
          /* Evaluation Results View */
          <div className="space-y-6 animate-fade-in">
            
            <div className={`p-6 sm:p-8 rounded-2xl border text-center space-y-3.5 shadow-xl ${
              evaluationResult.passed
                ? 'bg-emerald-950/40 border-emerald-500/50 shadow-emerald-950/30'
                : 'bg-rose-950/40 border-rose-500/50 shadow-rose-950/30'
            }`}>
              <div className={`h-16 w-16 rounded-2xl mx-auto flex items-center justify-center shadow-lg ${
                evaluationResult.passed ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
              }`}>
                {evaluationResult.passed ? <Trophy className="h-8 w-8" /> : <AlertCircle className="h-8 w-8" />}
              </div>

              <h3 className="text-2xl font-extrabold font-heading text-white">
                {evaluationResult.passed ? 'Congratulations! Quiz Passed! 🎉' : 'Needs More Practice 📚'}
              </h3>

              <div className="text-3xl sm:text-4xl font-black font-heading text-white font-mono">
                {evaluationResult.score}% Score
              </div>

              <p className="text-xs sm:text-sm text-slate-300">
                You answered {evaluationResult.correctCount} out of {evaluationResult.totalQuestions} questions correctly.
                {evaluationResult.passed && ` Earned +${evaluationResult.xpEarned} XP!`}
              </p>
            </div>

            {/* Answer Explanations */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Detailed Answer Breakdown</h4>
              <div className="space-y-3">
                {evaluationResult.results?.map((res, idx) => {
                  const q = quiz.questions.find(item => item.id === res.questionId);
                  return (
                    <div key={idx} className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 text-xs">
                      <div className="flex items-center justify-between font-semibold text-white">
                        <span>{idx + 1}. {q?.question}</span>
                        <span className={res.isCorrect ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                          {res.isCorrect ? '✓ Correct' : '✕ Incorrect'}
                        </span>
                      </div>
                      <p className="text-slate-300 italic bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80">
                        💡 {res.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800/90">
              {!evaluationResult.passed && (
                <button
                  onClick={() => setEvaluationResult(null)}
                  className="btn-secondary text-xs font-semibold"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Try Again</span>
                </button>
              )}
              <button
                onClick={onClose}
                className="btn-primary text-xs font-bold"
              >
                <span>Continue Learning</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

          </div>
        ) : (
          /* Quiz Question Stream */
          <div className="space-y-6">
            
            {quiz?.questions?.map((q, qIdx) => (
              <div key={q.id} className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3.5">
                <div className="text-sm font-bold text-white font-heading">
                  <span className="text-amber-400 font-mono mr-2 font-black">Q{qIdx + 1}.</span>
                  {q.question}
                </div>

                <div className="space-y-2.5">
                  {q.options?.map((opt, optIdx) => {
                    const isSelected = userAnswers[q.id] === optIdx;
                    return (
                      <button
                        type="button"
                        key={optIdx}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        className={`w-full p-3.5 rounded-xl border text-xs text-left font-medium transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-md shadow-amber-500/10'
                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-950'
                        }`}
                      >
                        <span>{opt}</span>
                        {isSelected && <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Quiz Action Footer */}
            <div className="pt-4 border-t border-slate-800/90 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">
                {answeredCount} of {totalQuestions} Questions Answered
              </span>
              <button
                onClick={handleSubmitQuiz}
                disabled={!isComplete || isSubmitting}
                className="btn-emerald text-xs font-bold py-2.5 px-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Evaluating Answers...</span>
                  </>
                ) : (
                  <>
                    <Award className="h-4 w-4" />
                    <span>Submit Evaluation</span>
                  </>
                )}
              </button>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
