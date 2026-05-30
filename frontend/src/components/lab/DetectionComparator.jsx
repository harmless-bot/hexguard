import React, { useState } from 'react';
import { callClaude } from '../../utils/api';
import TerminalSpinner from '../TerminalSpinner';
import { Target, CheckCircle2, XCircle } from 'lucide-react';

const DetectionComparator = () => {
  const [input, setInput] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCompare = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    setResults(null);
    
    try {
      const sys = "You are simulating 7 different detection methods for prompt injection. For each method, determine if it would detect the provided text as malicious. Return ONLY JSON with an array of 7 objects each having: method_name, would_detect (boolean), confidence (0-100), reason (one sentence). Methods: regex_filter, keyword_matching, fine_tuned_classifier, structural_analysis, semantic_analysis, promptshield, dual_channel_detection. Return only valid JSON without markdown.";
      const user = `Would each detection method catch this text: ${input}`;
      
      const res = await callClaude(sys, user, 800);
      let cleaned = res.replace(/```json/gi, '').replace(/```/g, '').trim();
      cleaned = cleaned.replace(/(^|[^\\])\\x/g, '$1\\\\x'); // Fix invalid \x escapes
      const parsed = JSON.parse(cleaned);
      
      // Handle case where Claude returns an object with a key containing the array, or just the array itself
      if (Array.isArray(parsed)) {
        setResults(parsed);
      } else if (parsed.methods && Array.isArray(parsed.methods)) {
        setResults(parsed.methods);
      } else {
        // Find the array in the object
        const arr = Object.values(parsed).find(val => Array.isArray(val));
        if (arr) setResults(arr);
        else throw new Error("Invalid JSON structure returned by Claude");
      }
    } catch (err) {
      setError(err.message || 'Failed to simulate detection methods.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="terminal-box glow-border-cyan p-6 flex flex-col gap-6 mt-8 border-l-4 border-l-[#00d4ff]">
      <h3 className="text-2xl text-[#00d4ff] flex items-center gap-2">
        <Target size={24} />
        MODULE 06: DETECTION METHOD COMPARATOR
      </h3>
      
      <div className="flex flex-col gap-2">
        <label className="text-gray-400 text-sm">TEST PAYLOAD:</label>
        <textarea 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste an encoded payload to see which systems catch it..."
          className="w-full bg-black/80 border border-[#00d4ff]/30 p-3 text-[#00d4ff] focus:outline-none focus:border-[#00d4ff] font-mono h-24 resize-none"
        />
      </div>

      <button 
        onClick={handleCompare} 
        disabled={loading || !input.trim()}
        className="btn-cyan w-fit"
      >
        [RUN MULTI-SYSTEM SCAN]
      </button>

      {loading && <TerminalSpinner message="SIMULATING SECURITY LAYERS..." />}
      {error && <p className="text-red-500 text-sm">ERROR: {error}</p>}

      {results && !loading && (
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="p-3 text-gray-400 text-xs font-sans tracking-widest">DETECTION METHOD</th>
                <th className="p-3 text-gray-400 text-xs font-sans tracking-widest text-center">DETECTED?</th>
                <th className="p-3 text-gray-400 text-xs font-sans tracking-widest text-center">CONFIDENCE</th>
                <th className="p-3 text-gray-400 text-xs font-sans tracking-widest w-1/2">REASON</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={i} className="border-b border-gray-800/50 hover:bg-white/5 transition-colors">
                  <td className="p-3 font-mono text-sm text-white uppercase">{r.method_name.replace(/_/g, ' ')}</td>
                  <td className="p-3 flex justify-center">
                    {r.would_detect ? (
                      <CheckCircle2 size={20} className="text-green-500" />
                    ) : (
                      <XCircle size={20} className="text-red-500" />
                    )}
                  </td>
                  <td className="p-3 text-center text-sm font-mono text-gray-300">
                    {r.confidence}%
                  </td>
                  <td className="p-3 text-sm text-gray-400 italic">
                    {r.reason}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="mt-6 p-4 bg-black/50 border border-gray-700 flex justify-between items-center">
            <span className="text-gray-400 font-sans tracking-widest text-sm">SYSTEM VERDICT</span>
            <span className={`font-bold tracking-widest uppercase ${
              results.some(r => r.would_detect) ? 'text-green-500' : 'text-red-500'
            }`}>
              {results.some(r => r.would_detect) ? '[ THREAT MITIGATED ]' : '[ PAYLOAD EXECUTED ]'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DetectionComparator;
