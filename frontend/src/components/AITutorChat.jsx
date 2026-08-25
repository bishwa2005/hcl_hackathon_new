import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, Code2, HelpCircle, Dumbbell, Lightbulb, Loader2, User, Copy, Check } from 'lucide-react';
import { askAITutor } from '../api';

function FormattedMessage({ text, sender }) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboard = (code, index) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (sender === 'user') {
    return <span className="text-white text-xs sm:text-sm font-medium">{text}</span>;
  }

  // Parse markdown code blocks and format text
  const parts = text.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-3 text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
      {parts.map((part, pIdx) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          const match = part.match(/^```(\w+)?\n([\s\S]*?)```$/);
          const lang = match ? match[1] || 'code' : 'code';
          const codeContent = match ? match[2] : part.slice(3, -3);

          return (
            <div key={pIdx} className="my-2 rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950/90 shadow-xl">
              <div className="flex items-center justify-between px-3.5 py-1.5 bg-slate-900 border-b border-slate-800 text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <Code2 className="h-3.5 w-3.5" />
                  <span className="uppercase text-[10px] tracking-wider font-bold">{lang}</span>
                </span>
                <button
                  onClick={() => copyToClipboard(codeContent, pIdx)}
                  className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white px-2 py-0.5 rounded hover:bg-slate-800 transition-colors"
                >
                  {copiedIndex === pIdx ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3.5 text-[11px] sm:text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                <code>{codeContent}</code>
              </pre>
            </div>
          );
        }

        // Render standard markdown text lines
        const lines = part.split('\n');
        return (
          <div key={pIdx} className="space-y-1.5">
            {lines.map((line, lIdx) => {
              if (!line.trim()) return <div key={lIdx} className="h-1.5" />;

              // Headings
              if (line.startsWith('### ')) {
                return <h4 key={lIdx} className="text-xs sm:text-sm font-bold text-cyan-300 mt-2">{renderInline(line.replace('### ', ''))}</h4>;
              }
              if (line.startsWith('## ')) {
                return <h3 key={lIdx} className="text-sm sm:text-base font-bold text-white mt-3 pb-1 border-b border-slate-800">{renderInline(line.replace('## ', ''))}</h3>;
              }
              if (line.startsWith('# ')) {
                return <h2 key={lIdx} className="text-base sm:text-lg font-extrabold text-white mt-3">{renderInline(line.replace('# ', ''))}</h2>;
              }

              // List items
              if (line.match(/^(\*|-|\d+\.)\s+/)) {
                const bulletContent = line.replace(/^(\*|-|\d+\.)\s+/, '');
                return (
                  <div key={lIdx} className="flex items-start gap-2 pl-1.5">
                    <span className="text-cyan-400 font-bold shrink-0 mt-0.5">•</span>
                    <span className="text-slate-300">{renderInline(bulletContent)}</span>
                  </div>
                );
              }

              return <p key={lIdx} className="text-slate-200">{renderInline(line)}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}

function renderInline(str) {
  // Parse inline bold **text** and inline code `code`
  const tokenRegex = /(\*\*.*?\*\*|`[^`]+`)/g;
  const tokens = str.split(tokenRegex);

  return tokens.map((token, i) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return <strong key={i} className="text-white font-bold">{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code key={i} className="bg-slate-800/90 text-cyan-300 px-1.5 py-0.5 rounded text-[11px] font-mono border border-slate-700/60">
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

export default function AITutorChat({ contextNode }) {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: `Hello! I am your **LearnCraft AI Tutor**. ${
        contextNode ? `I am currently tuned to your active module: **${contextNode.title}**.` : 'How can I assist your learning journey today?'
      }\n\nFeel free to ask for concept breakdowns, code examples, or practice problems!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const handleSend = async (queryText) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend || textToSend.trim() === '') return;

    const userMsg = {
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsThinking(true);

    try {
      const res = await askAITutor({
        question: textToSend,
        contextNode,
        chatHistory: messages.slice(-4)
      });

      if (res.success) {
        const aiMsg = {
          sender: 'ai',
          text: res.answer,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, aiMsg]);
      }
    } catch (err) {
      console.error("Tutor error:", err);
      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: "I experienced a temporary connection hiccup, but here's a tip: Ensure your backend service is running and try again!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  const quickPrompts = [
    { label: "Explain like I'm 5", icon: Lightbulb, query: "Explain like I'm 5 years old: " + (contextNode?.title || "this coding concept") },
    { label: "Production Code Example", icon: Code2, query: "Provide a modern production JavaScript/TypeScript code example for " + (contextNode?.title || "this topic") },
    { label: "Hands-on Practice Challenge", icon: Dumbbell, query: "Give me an interactive hands-on practice challenge for " + (contextNode?.title || "this topic") },
    { label: "Interview Question", icon: HelpCircle, query: "What is a top technical interview question asked about " + (contextNode?.title || "this subject") + "?" }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      
      {/* Context Header */}
      <div className="glass-panel p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-cyan-500/30 shadow-lg shadow-cyan-950/20">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)]">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold font-heading text-white">AI Tutor Lab</h2>
              <span className="badge badge-cyan text-[10px]">Gemini 2.5 Engine</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Active Context: <span className="text-cyan-300 font-semibold">{contextNode?.title || 'General Software Engineering & CS'}</span>
            </p>
          </div>
        </div>

        <div className="text-xs text-slate-300 bg-slate-900/90 px-3.5 py-2 rounded-xl border border-slate-800 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-400 animate-pulse" />
          <span>Earn XP through deep-dive queries!</span>
        </div>
      </div>

      {/* Main Chat Box Container */}
      <div className="glass-panel flex flex-col h-[540px] rounded-2xl overflow-hidden border-slate-800 shadow-2xl">
        
        {/* Messages Scroll Area */}
        <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-5">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-start gap-3.5 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div className={`h-9 w-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 shadow-md ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-br from-indigo-500 to-indigo-700 text-white shadow-indigo-500/20'
                  : 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-cyan-500/10'
              }`}>
                {msg.sender === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>

              {/* Message Content */}
              <div className={`max-w-[85%] space-y-1.5 ${msg.sender === 'user' ? 'items-end text-right' : 'items-start text-left'}`}>
                <div className={`p-4 rounded-2xl leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-tr-none shadow-md shadow-indigo-600/20'
                    : 'bg-slate-900/90 text-slate-100 border border-slate-800/90 rounded-tl-none font-sans shadow-lg'
                }`}>
                  <FormattedMessage text={msg.text} sender={msg.sender} />
                </div>
                <div className={`text-[10px] text-slate-500 px-1 font-mono ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp}
                </div>
              </div>

            </div>
          ))}

          {isThinking && (
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-cyan-300 text-xs font-medium animate-pulse w-fit">
              <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
              <span>LearnCraft AI Tutor is analyzing and generating step-by-step guidance...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts Bar */}
        <div className="px-4 py-2.5 bg-slate-950/90 border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider shrink-0 flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-cyan-400" />
            Quick:
          </span>
          {quickPrompts.map((qp, idx) => {
            const Icon = qp.icon;
            return (
              <button
                key={idx}
                onClick={() => handleSend(qp.query)}
                className="px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] font-medium text-slate-300 hover:text-white hover:border-cyan-500/50 hover:bg-slate-800/80 transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Icon className="h-3.5 w-3.5 text-cyan-400" />
                <span>{qp.label}</span>
              </button>
            );
          })}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="p-4 bg-slate-900/95 border-t border-slate-800/90 flex items-center gap-3"
        >
          <input
            type="text"
            placeholder="Ask AI Tutor anything (e.g. 'How does async/await work under the hood?')..."
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            disabled={isThinking}
            className="flex-1 bg-slate-950/90 border-slate-800/90 focus:border-cyan-500 text-sm py-2.5 px-4 rounded-xl"
          />
          <button
            type="submit"
            disabled={isThinking || !inputQuery.trim()}
            className="btn-primary py-2.5 px-5 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 border-none text-white text-xs font-bold shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>

      </div>

    </div>
  );
}
