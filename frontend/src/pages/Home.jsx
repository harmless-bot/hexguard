import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { callClaude } from '../utils/api';
import TerminalSpinner from '../components/TerminalSpinner';
import TerminalError from '../components/TerminalError';
import { ShieldAlert, FileText, Database, Activity } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { stats, setStats } = useContext(AppContext);
  
  const [introText, setIntroText] = useState('');
  const [displayedIntro, setDisplayedIntro] = useState('');
  const [loadingIntro, setLoadingIntro] = useState(true);
  const [introError, setIntroError] = useState(null);
  
  const [loadingStats, setLoadingStats] = useState(!stats);
  const [statsError, setStatsError] = useState(null);

  // Fetch Intro
  useEffect(() => {
    let isMounted = true;
    const fetchIntro = async () => {
      try {
        const sys = "You are an AI security researcher introducing a platform about hexadecimal prompt injection attacks. Create a dramatic 3-sentence introduction. Be technical and intense.";
        const user = "Write the introduction.";
        const res = await callClaude(sys, user, 150);
        if (isMounted) {
          setIntroText(res);
          setLoadingIntro(false);
        }
      } catch (err) {
        if (isMounted) {
          setIntroError(err.message);
          setLoadingIntro(false);
        }
      }
    };
    
    fetchIntro();
    return () => { isMounted = false; };
  }, []);

  // Fetch Stats JSON
  useEffect(() => {
    let isMounted = true;
    const fetchStats = async () => {
      if (stats) return; // already fetched
      
      try {
        const sys = "You are a data analyst for an AI security research paper. Return ONLY valid JSON, no markdown, no explanation.";
        const user = "From the research paper on hexadecimal prompt injection by Divyanshu Rai: return a JSON object with these exact keys: attack_success_max (99), detection_accuracy (97.94), models_tested (7), patterns_analyzed (15), model_vulnerabilities (array of objects with name and success_rate for all 7 models: GPT-4o 99, GPT-4 87, ChatGPT 78, LLaMA-3 72, Qwen-2.5 65, Claude-3.5 51, Claude-3 33), detection_methods (array with name and accuracy for all 7 methods), defence_mechanisms (array with name and reduction for all 7 defences). Return only the JSON object.";
        
        const res = await callClaude(sys, user, 1000);
        let parsed = null;
        try {
          // clean any possible markdown wrapping if Claude disobeys
          let cleaned = res.replace(/```json/gi, '').replace(/```/g, '').trim();
          cleaned = cleaned.replace(/(^|[^\\])\\x/g, '$1\\\\x');
          parsed = JSON.parse(cleaned);
        } catch (e) {
          throw new Error("Failed to parse JSON from Claude response");
        }
        
        if (isMounted) {
          setStats(parsed);
          setLoadingStats(false);
        }
      } catch (err) {
        if (isMounted) {
          setStatsError(err.message);
          setLoadingStats(false);
        }
      }
    };
    
    fetchStats();
    return () => { isMounted = false; };
  }, [stats, setStats]);

  // Typing effect
  useEffect(() => {
    if (!introText) return;
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedIntro(introText.slice(0, index));
      index++;
      if (index > introText.length) clearInterval(interval);
    }, 30); // 30ms per char
    
    return () => clearInterval(interval);
  }, [introText]);

  return (
    <div className="flex flex-col gap-12">
      {/* Hero Section */}
      <section className="mt-8">
        <h1 className="text-6xl md:text-8xl mb-6 flex items-center gap-4 text-[#00ff88]">
          <ShieldAlert size={64} className="animate-pulse" />
          HEX_INJECT
        </h1>
        
        <div className="terminal-box glow-border min-h-[150px] mb-8">
          {loadingIntro ? (
            <TerminalSpinner message="GENERATING PLATFORM INTRODUCTION..." />
          ) : introError ? (
            <TerminalError error={introError} onRetry={() => window.location.reload()} />
          ) : (
            <p className="text-lg md:text-xl leading-relaxed text-[#00ff88]">
              {'>'} {displayedIntro}<span className="animate-pulse">_</span>
            </p>
          )}
        </div>

        <button 
          onClick={() => navigate('/research')}
          className="group flex items-center gap-4 bg-black border border-[#00ff88] p-6 w-full max-w-2xl hover:bg-[#00ff88]/10 transition-all cursor-pointer"
        >
          <FileText size={48} className="text-[#00ff88] group-hover:scale-110 transition-transform" />
          <div className="text-left">
            <h2 className="text-2xl text-white mb-1 tracking-widest">RESEARCH PAPER</h2>
            <p className="text-[#00ff88] text-sm">Read the full paper on HEX_INJEC Research</p>
          </div>
          <div className="ml-auto text-[#00ff88] group-hover:translate-x-2 transition-transform">
            [ACCESS →]
          </div>
        </button>
      </section>

      {/* Stats Section */}
      <section>
        <h2 className="text-3xl mb-6 flex items-center gap-3">
          <Database size={32} className="text-[#00d4ff]" />
          <span className="text-white">RESEARCH DATASET</span>
        </h2>
        
        {loadingStats ? (
          <TerminalSpinner message="FETCHING STATISTICAL DATASET..." />
        ) : statsError ? (
          <TerminalError error={statsError} />
        ) : stats ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="terminal-box glow-border-cyan flex flex-col justify-center items-center py-8">
              <span className="text-5xl font-sans text-[#00d4ff] mb-2">{stats.attack_success_max}%</span>
              <span className="text-xs tracking-widest uppercase text-gray-400">Max Attack Success</span>
            </div>
            
            <div className="terminal-box glow-border-cyan flex flex-col justify-center items-center py-8">
              <span className="text-5xl font-sans text-[#00d4ff] mb-2">{stats.detection_accuracy}%</span>
              <span className="text-xs tracking-widest uppercase text-gray-400">Detection Accuracy</span>
            </div>

            <div className="terminal-box glow-border-cyan flex flex-col justify-center items-center py-8">
              <span className="text-5xl font-sans text-[#00d4ff] mb-2">{stats.models_tested}</span>
              <span className="text-xs tracking-widest uppercase text-gray-400">Models Tested</span>
            </div>

            <div className="terminal-box glow-border-cyan flex flex-col justify-center items-center py-8">
              <span className="text-5xl font-sans text-[#00d4ff] mb-2">{stats.patterns_analyzed}</span>
              <span className="text-xs tracking-widest uppercase text-gray-400">Attack Patterns</span>
            </div>
          </div>
        ) : null}
      </section>
      
      {/* Links to Lab and Viz */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
        <button 
          onClick={() => navigate('/lab')}
          className="flex items-center justify-between terminal-box glow-border p-6 hover:bg-[#00ff88]/10 transition-colors"
        >
          <div className="flex items-center gap-4">
            <Activity size={32} className="text-[#00ff88]" />
            <span className="text-xl font-sans text-white tracking-widest">INTERACTIVE LAB</span>
          </div>
          <span className="text-[#00ff88]">[LAUNCH]</span>
        </button>

        <button 
          onClick={() => navigate('/visualizations')}
          className="flex items-center justify-between terminal-box glow-border-cyan p-6 hover:bg-[#00d4ff]/10 transition-colors"
        >
          <div className="flex items-center gap-4">
            <Database size={32} className="text-[#00d4ff]" />
            <span className="text-xl font-sans text-white tracking-widest">VISUALIZATIONS</span>
          </div>
          <span className="text-[#00d4ff]">[VIEW]</span>
        </button>
      </section>
    </div>
  );
};

export default Home;
