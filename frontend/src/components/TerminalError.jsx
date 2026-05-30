import React from 'react';
import { AlertTriangle } from 'lucide-react';

const TerminalError = ({ error, onRetry }) => {
  return (
    <div className="terminal-box glow-border-red p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 text-red-500 font-bold mb-2">
        <AlertTriangle size={20} />
        <span>SYSTEM ERROR DETECTED</span>
      </div>
      <p className="text-red-400">{'>'} EXCEPTION: {error || 'Unknown Error'}</p>
      <p className="text-red-400">{'>'} ACTION REQUIRED TO PROCEED.</p>
      
      {onRetry && (
        <button 
          onClick={onRetry}
          className="mt-4 px-4 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-black transition-all w-fit font-bold"
        >
          [RETRY CONNECTION]
        </button>
      )}
    </div>
  );
};

export default TerminalError;
