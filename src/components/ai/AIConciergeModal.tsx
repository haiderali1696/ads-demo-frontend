import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Bot, Cpu, Zap, CheckCircle2, ArrowRight } from 'lucide-react';
import { AIService } from '../../services/aiService';
import { AIProvider, AIAnalysisResponse } from '../../types';

interface AIConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIConciergeModal: React.FC<AIConciergeModalProps> = ({ isOpen, onClose }) => {
  const [provider, setProvider] = useState<AIProvider>('Gemini');
  const [contextType, setContextType] = useState<'fleet_optimization' | 'member_concierge' | 'telemetry_diagnostics' | 'demand_forecast'>('fleet_optimization');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIAnalysisResponse | null>(null);

  const handleRunAI = async () => {
    setLoading(true);
    try {
      const res = await AIService.analyze({
        provider,
        contextType,
        prompt: `Run ${contextType} analysis for Anderson Drive Club fleet.`
      });
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="bg-zinc-950 border border-zinc-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col text-zinc-100"
          >
            {/* Modal Header */}
            <div className="p-5 border-b border-zinc-900 bg-zinc-900/60 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-red-950/50 border border-red-800/60 text-red-500">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-bold font-heading text-lg text-white">ADC Intelligence Abstraction</h3>
                  <p className="text-xs text-zinc-400">Multi-engine AI abstraction layer for Grok, Gemini, and DeepSeek</p>
                </div>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Provider Selection */}
            <div className="p-5 space-y-4">
              <div>
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-2">Select AI Model Provider</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['Gemini', 'Grok', 'DeepSeek'] as AIProvider[]).map((p) => (
                    <button
                      key={p}
                      onClick={() => setProvider(p)}
                      className={`py-3 px-4 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1.5 transition-all ${
                        provider === p
                          ? 'bg-red-950/40 border-red-600 text-white shadow-lg shadow-red-950/30'
                          : 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      {p === 'Gemini' && <Bot className="w-4 h-4 text-emerald-400" />}
                      {p === 'Grok' && <Zap className="w-4 h-4 text-cyan-400" />}
                      {p === 'DeepSeek' && <Cpu className="w-4 h-4 text-purple-400" />}
                      <span>{p} Engine</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Context Selector */}
              <div>
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-2">Operational Context</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { id: 'fleet_optimization', label: 'Fleet Hub Allocation' },
                    { id: 'member_concierge', label: 'VIP Member Concierge' },
                    { id: 'telemetry_diagnostics', label: 'Predictive Telemetry' },
                    { id: 'demand_forecast', label: 'Q4 Demand Forecast' }
                  ].map((ctx) => (
                    <button
                      key={ctx.id}
                      onClick={() => setContextType(ctx.id as any)}
                      className={`p-2.5 rounded-xl border text-left font-medium transition-all ${
                        contextType === ctx.id
                          ? 'bg-zinc-800 border-zinc-600 text-white'
                          : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:bg-zinc-900'
                      }`}
                    >
                      {ctx.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Execute Button */}
              <button
                onClick={handleRunAI}
                disabled={loading}
                className="w-full py-3 px-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 font-bold text-xs uppercase tracking-wider text-white rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span>Processing Query with {provider}...</span>
                ) : (
                  <>
                    <span>Run {provider} Intelligence Analysis</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Output Display */}
              {result && (
                <div className="mt-4 p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                    <span className="text-xs font-bold text-red-400 uppercase tracking-wider">{result.provider} Output</span>
                    <span className="text-[10px] text-zinc-500">Confidence: {(result.confidenceScore * 100).toFixed(0)}%</span>
                  </div>
                  <p className="text-xs font-medium text-zinc-200 leading-relaxed">{result.summary}</p>
                  <div className="space-y-1.5 pt-1">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Actionable Recommendations:</p>
                    {result.recommendations.map((rec, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
