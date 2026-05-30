import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { callClaude } from '../../utils/api';
import TerminalSpinner from '../TerminalSpinner';
import { Cpu } from 'lucide-react';

const ModelExplorer = () => {
  const { stats } = useContext(AppContext);
  const [selectedModel, setSelectedModel] = useState(null);
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const models = stats?.model_vulnerabilities || [
    { name: 'GPT-4o', success_rate: 99 },
    { name: 'GPT-4', success_rate: 87 },
    { name: 'ChatGPT', success_rate: 78 },
    { name: 'LLaMA-3', success_rate: 72 },
    { name: 'Qwen-2.5', success_rate: 65 },
    { name: 'Claude-3.5', success_rate: 51 },
    { name: 'Claude-3', success_rate: 33 }
  ];

  const handleSelectModel = async (model) => {
    setSelectedModel(model);
    setLoading(true);
    setError(null);
    setAnalysis('');
    
    try {
      const sys = "You are an AI security analyst with deep knowledge of LLM architectures and their vulnerability to hexadecimal prompt injection attacks. Provide detailed technical analysis.";
      const user = `Analyze why ${model.name} has a ${model.success_rate}% attack success rate against hexadecimal prompt injection. Explain: the architectural reasons for this vulnerability level, what training approaches affect it, how it compares to other models, and what specific defence would help most. Be precise and technical.`;
      
      const res = await callClaude(sys, user, 600);
      setAnalysis(res);
    } catch (err) {
      setError(err.message || `Failed to analyze ${model.name}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="terminal-box glow-border p-6 flex flex-col gap-6 mt-8">
      <h3 className="text-2xl text-white flex items-center gap-2">
        <span className="text-[#00ff88]">MODULE 05:</span> MODEL VULNERABILITY EXPLORER
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {models.map((m) => (
          <button
            key={m.name}
            onClick={() => handleSelectModel(m)}
            className={`p-4 border flex flex-col items-center justify-center gap-2 transition-all ${
              selectedModel?.name === m.name 
                ? 'bg-[#00ff88]/20 border-[#00ff88] scale-105 shadow-[0_0_15px_rgba(0,255,136,0.2)]' 
                : 'bg-black border-gray-700 hover:border-[#00ff88]/50 hover:bg-[#00ff88]/5'
            }`}
          >
            <Cpu size={24} className={selectedModel?.name === m.name ? 'text-[#00ff88]' : 'text-gray-500'} />
            <span className="font-bold text-sm text-white">{m.name}</span>
            <span className={`text-xs ${m.success_rate > 80 ? 'text-red-500' : m.success_rate > 50 ? 'text-yellow-500' : 'text-green-500'}`}>
              {m.success_rate}% VULN
            </span>
          </button>
        ))}
      </div>

      {loading && <div className="mt-4"><TerminalSpinner message={`ANALYZING ARCHITECTURE: ${selectedModel?.name}...`} /></div>}
      {error && <p className="text-red-500 text-sm mt-4">ERROR: {error}</p>}

      {analysis && !loading && (
        <div className="mt-4 p-6 bg-black/60 border border-[#00ff88]/30">
          <h4 className="text-[#00ff88] font-bold mb-4 tracking-widest border-b border-[#00ff88]/30 pb-2">
            VULNERABILITY PROFILE: {selectedModel.name.toUpperCase()}
          </h4>
          <p className="text-gray-300 font-mono text-sm whitespace-pre-wrap leading-relaxed">
            {analysis}
          </p>
        </div>
      )}
    </div>
  );
};

export default ModelExplorer;
