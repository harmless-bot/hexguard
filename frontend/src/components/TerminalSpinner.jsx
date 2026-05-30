import React from 'react';

const TerminalSpinner = ({ message = "PROCESSING SECURITY ANALYSIS..." }) => {
  return (
    <div className="terminal-box glow-border-cyan p-6 flex flex-col gap-2">
      <p className="text-[#00d4ff]">{'>'} QUERYING AI MODEL...</p>
      <p className="text-[#00d4ff] typing-effect">{'>'} {message}</p>
      <div className="flex gap-2 mt-2">
        <div className="w-2 h-4 bg-[#00d4ff] animate-pulse"></div>
        <div className="w-2 h-4 bg-[#00d4ff] animate-pulse delay-75"></div>
        <div className="w-2 h-4 bg-[#00d4ff] animate-pulse delay-150"></div>
      </div>
    </div>
  );
};

export default TerminalSpinner;
