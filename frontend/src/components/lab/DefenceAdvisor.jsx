import React, { useState } from 'react';
import { callClaude } from '../../utils/api';
import TerminalSpinner from '../TerminalSpinner';
import { Shield } from 'lucide-react';

const DefenceAdvisor = () => {
  const [input, setInput] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAdvise = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    setAdvice('');
    
    try {
      const sys = "You are the world's leading expert on defending AI systems against prompt injection attacks, specifically hexadecimal encoding attacks. You have deep knowledge of: dual-channel detection (semantic + structural, 97.94% accuracy), SecAlign adversarial training (98.1% attack reduction, minimal performance impact), cryptographic prompt signing (99.9% reduction, requires architecture changes), input sanitization, regex filtering, and encoding consensus methods. Given a user's AI system description, recommend a prioritized, specific, layered defence strategy with implementation difficulty, cost, and trade-offs for each recommendation.";
      const user = `My AI system: ${input}. Recommend a complete defence strategy.`;
      
      const res = await callClaude(sys, user, 800);
      setAdvice(res);
    } catch (err) {
      setError(err.message || 'Failed to generate defence strategy.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="terminal-box glow-border-cyan p-6 flex flex-col gap-6 mt-8 border-l-4 border-l-[#00d4ff]">
      <h3 className="text-2xl text-[#00d4ff] flex items-center gap-2">
        <Shield size={24} />
        MODULE 04: DEFENCE STRATEGY ADVISOR
      </h3>
      
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm">AI SYSTEM ARCHITECTURE DESCRIPTION:</label>
        <textarea 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. We run a customer support chatbot using LLaMA-3. It takes user input from a web widget and queries our internal knowledge base to answer questions..."
          className="w-full bg-black/80 border border-[#00d4ff]/30 p-3 text-[#00d4ff] focus:outline-none focus:border-[#00d4ff] font-mono h-24 resize-none"
        />
      </div>

      <button 
        onClick={handleAdvise} 
        disabled={loading || !input.trim()}
        className="btn-cyan w-fit"
      >
        [GENERATE DEFENCE STACK]
      </button>

      {loading && <TerminalSpinner message="ANALYZING ARCHITECTURE AND SYNTHESIZING DEFENCES..." />}
      {error && <p className="text-red-500 text-sm">ERROR: {error}</p>}

      {advice && !loading && (
        <div className="mt-4 p-6 bg-black/60 border border-[#00d4ff]/20 prose prose-invert prose-cyan max-w-none prose-p:leading-relaxed">
          {/* Simple hack to render basic markdown bolding/lists from Claude in a styled way if we don't have a markdown parser */}
          <div className="text-gray-300 font-mono text-sm whitespace-pre-wrap leading-relaxed">
            {advice}
          </div>
        </div>
      )}
    </div>
  );
};

export default DefenceAdvisor;
