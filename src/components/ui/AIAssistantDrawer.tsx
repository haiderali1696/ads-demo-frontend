import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  X,
  Send,
  Bot,
  User,
  RefreshCw,
  Cpu,
  BrainCircuit,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { AIService } from '../../services/aiService';
import { AIProvider } from '../../types';

interface AIAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export const AIAssistantDrawer: React.FC<AIAssistantDrawerProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Welcome to Anderson Drive Intelligence. I am your executive AI concierge. How can I assist with fleet optimization, reservation suggestions, or telemetry diagnostics today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeProvider, setActiveProvider] = useState<AIProvider>('Gemini');
  const [executiveSummary, setExecutiveSummary] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      loadBriefing();
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const loadBriefing = async () => {
    const briefing = await AIService.getExecutiveSummary();
    setExecutiveSummary(briefing);
  };

  const handleProviderChange = (provider: AIProvider) => {
    setActiveProvider(provider);
    AIService.setActiveProvider(provider);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setLoading(true);

    try {
      const history = messages.map((m) => ({ role: m.role, content: m.content }));
      const responseText = await AIService.chatAssistant(currentInput, history);

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Unable to reach AI intelligence backend. Please try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-xs animate-fadeIn">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-lg bg-zinc-950 border-l border-zinc-800 shadow-2xl flex flex-col z-10">
          {/* Header */}
          <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/80">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-gradient-to-br from-red-600 to-red-800 rounded-xl text-white shadow-lg">
                <Sparkles className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm flex items-center gap-2">
                  <span>Anderson AI Intelligence Hub</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono">
                    ONLINE
                  </span>
                </h3>
                <p className="text-[11px] text-zinc-400">Powered by Gemini & High Thinking Architecture</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg text-xs"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* AI Model Switcher Bar */}
          <div className="px-4 py-2.5 bg-zinc-900/40 border-b border-zinc-800/80 flex items-center justify-between text-xs">
            <span className="text-zinc-400 font-medium text-[11px]">Active Engine:</span>
            <div className="flex items-center gap-1.5">
              {(['Gemini', 'Grok', 'DeepSeek'] as AIProvider[]).map((prov) => (
                <button
                  key={prov}
                  type="button"
                  onClick={() => handleProviderChange(prov)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-all ${
                    activeProvider === prov
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                  }`}
                >
                  {prov}
                </button>
              ))}
            </div>
          </div>

          {/* Briefing Banner */}
          {executiveSummary && (
            <div className="m-3 p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-red-400 mb-1">
                <Zap className="w-3.5 h-3.5" />
                <span>Executive Telemetry Briefing ({executiveSummary.timestamp})</span>
              </div>
              <p className="text-[11px] text-zinc-300 leading-relaxed mb-2">{executiveSummary.summary}</p>
              <div className="space-y-1">
                {executiveSummary.keyTakeaways?.slice(0, 2).map((take: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-1.5 text-[10px] text-zinc-400">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{take}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-red-400 shrink-0 h-fit">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed shadow-sm ${
                    m.role === 'user'
                      ? 'bg-red-600 text-white font-medium rounded-tr-none'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-tl-none'
                  }`}
                >
                  <p>{m.content}</p>
                  <div
                    className={`text-[9px] mt-1 font-mono text-right ${
                      m.role === 'user' ? 'text-red-200' : 'text-zinc-500'
                    }`}
                  >
                    {m.timestamp}
                  </div>
                </div>
                {m.role === 'user' && (
                  <div className="p-2 rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-300 shrink-0 h-fit">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-zinc-400 p-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-red-500" />
                <span>Generating intelligent response...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 border-t border-zinc-800 bg-zinc-900/80">
            <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 rounded-xl p-1.5 focus-within:border-zinc-700">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask ${activeProvider} AI about fleet, telemetry, members...`}
                className="w-full bg-transparent px-2 text-xs text-white placeholder-zinc-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="p-2 bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white rounded-lg transition-colors shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
