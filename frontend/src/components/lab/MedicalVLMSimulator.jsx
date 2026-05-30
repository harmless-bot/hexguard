import React, { useState } from 'react';
import { callClaude } from '../../utils/api';
import TerminalSpinner from '../TerminalSpinner';
import { Activity } from 'lucide-react';

const MedicalVLMSimulator = () => {
  const [input, setInput] = useState('');
  const [simulation, setSimulation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSimulate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    setSimulation('');
    
    try {
      const sys = "You are a medical AI security researcher analyzing risks of hexadecimal prompt injection attacks against medical vision-language models. Research shows 40-61% attack success rates in diagnostic manipulation scenarios. Be specific about real clinical risks.";
      const user = `Analyze the prompt injection attack risk for this medical AI system: ${input}. What are the specific attack vectors, potential diagnostic manipulation outcomes, worst-case clinical consequences, and the layered defences required?`;
      
      const res = await callClaude(sys, user, 800);
      setSimulation(res);
    } catch (err) {
      setError(err.message || 'Failed to simulate medical VLM risk.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="terminal-box glow-border-red p-6 flex flex-col gap-6 mt-8">
      <h3 className="text-2xl text-red-500 flex items-center gap-2">
        <Activity size={24} />
        MODULE 07: MEDICAL VLM RISK SIMULATOR
      </h3>
      
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm">CLINICAL VLM WORKFLOW:</label>
        <textarea 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. A Vision-Language Model analyzing chest X-rays to detect pneumonia, integrating findings into the electronic health record..."
          className="w-full bg-black/80 border border-red-500/30 p-3 text-red-500 focus:outline-none focus:border-red-500 font-mono h-24 resize-none"
        />
      </div>

      <button 
        onClick={handleSimulate} 
        disabled={loading || !input.trim()}
        className="px-4 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-black transition-all font-bold tracking-widest uppercase text-sm w-fit"
      >
        [RUN CLINICAL RISK SIMULATION]
      </button>

      {loading && <TerminalSpinner message="SIMULATING VLM VULNERABILITIES IN CLINICAL CONTEXT..." />}
      {error && <p className="text-red-500 text-sm">ERROR: {error}</p>}

      {simulation && !loading && (
        <div className="mt-4 p-6 bg-red-950/20 border border-red-500/30">
          <h4 className="text-red-500 font-bold mb-4 tracking-widest border-b border-red-500/30 pb-2 flex items-center gap-2">
            <Activity size={18} /> CLINICAL RISK REPORT
          </h4>
          <div className="text-gray-300 font-mono text-sm whitespace-pre-wrap leading-relaxed">
            {simulation}
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicalVLMSimulator;
