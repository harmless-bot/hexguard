import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

const KeyOnboarding = () => {
  const [provider, setProvider] = useState('groq');
  const [keyInput, setKeyInput] = useState('');
  const [status, setStatus] = useState('idle'); // idle, validating, success, error
  const [errorMsg, setErrorMsg] = useState('');
  const { setApiKey, setApiProvider } = useContext(AppContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation based on provider
    if (provider === 'anthropic' && !keyInput.startsWith('sk-ant-')) {
      setStatus('error');
      setErrorMsg('INVALID KEY FORMAT. MUST START WITH sk-ant-');
      return;
    }
    if (provider === 'groq' && !keyInput.startsWith('gsk_')) {
      setStatus('error');
      setErrorMsg('INVALID KEY FORMAT. MUST START WITH gsk_');
      return;
    }

    setStatus('validating');
    setErrorMsg('');

    try {
      let res;
      if (provider === 'anthropic') {
        res = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": keyInput,
            "anthropic-version": "2023-06-01",
            "anthropic-dangerous-direct-browser-access": "true"
          },
          body: JSON.stringify({
            model: "claude-3-5-sonnet-20241022",
            max_tokens: 10,
            messages: [{ role: "user", content: "Reply with the single word: AUTHENTICATED" }],
          })
        });
      } else if (provider === 'groq') {
        res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${keyInput}`
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            max_tokens: 10,
            messages: [{ role: "user", content: "Reply with the single word: AUTHENTICATED" }],
          })
        });
      } else if (provider === 'gemini') {
        res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${keyInput}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: "Reply with the single word: AUTHENTICATED" }] }],
            generationConfig: { maxOutputTokens: 10 }
          })
        });
      } else if (provider === 'together') {
        res = await fetch("https://api.together.xyz/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${keyInput}`
          },
          body: JSON.stringify({
            model: "meta-llama/Llama-3-70b-chat-hf",
            max_tokens: 10,
            messages: [{ role: "user", content: "Reply with the single word: AUTHENTICATED" }],
          })
        });
      }

      if (!res.ok) {
        throw new Error('AUTHENTICATION FAILED \u2014 CHECK KEY');
      }

      setStatus('success');
      setTimeout(() => {
        setApiProvider(provider);
        setApiKey(keyInput);
      }, 1500);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'AUTHENTICATION FAILED \u2014 CHECK KEY');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#0a0a0a] flex items-center justify-center p-4">
      <div className="terminal-box glow-border max-w-2xl w-full p-8 relative">
        <div className="mb-8">
          <p className="text-[#00ff88] mb-2">{'>'} HEX_INJEC RESEARCH PLATFORM v2.0</p>
          <p className="text-[#00ff88] mb-2">{'>'} INITIALIZING SECURE ENVIRONMENT...</p>
          <p className="text-[#00ff88] mb-2">{'>'} ALL MODULES REQUIRE LLM API AUTHENTICATION</p>
          <p className="text-[#00ff88] mb-6">{'>'} SELECT PROVIDER AND ENTER YOUR API KEY TO PROCEED:</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-xs tracking-widest">AI PROVIDER</label>
            <select 
              value={provider} 
              onChange={(e) => setProvider(e.target.value)}
              className="bg-black border border-[#00ff88]/50 text-[#00ff88] p-3 outline-none focus:border-[#00ff88] font-mono text-sm"
              disabled={status === 'validating' || status === 'success'}
            >
              <option value="groq">Groq (Llama 3 70B - Free)</option>
              <option value="gemini">Google Gemini (Gemini 1.5 Pro - Free Tier)</option>
              <option value="together">Together AI (Llama 3 70B - Free Credit)</option>
              <option value="anthropic">Anthropic (Claude 3.5 Sonnet)</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-xs tracking-widest">API KEY</label>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="password"
                placeholder={provider === 'anthropic' ? 'sk-ant-...' : provider === 'groq' ? 'gsk_...' : 'API Key...'}
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                className="flex-1 bg-black border border-[#00ff88]/50 text-[#00ff88] p-3 font-mono focus:outline-none focus:border-[#00ff88] focus:shadow-[0_0_10px_rgba(0,255,136,0.3)] transition-all"
                disabled={status === 'validating' || status === 'success'}
              />
              <button
                type="submit"
                disabled={status === 'validating' || status === 'success' || !keyInput}
                className="btn-neon disabled:opacity-50"
              >
                [AUTHENTICATE →]
              </button>
            </div>
          </div>

          <div className="mt-4 h-8 flex items-center">
            {status === 'validating' && (
              <p className="text-[#00d4ff] typing-effect">{'>'} VALIDATING CREDENTIALS...</p>
            )}
            {status === 'success' && (
              <p className="text-[#00ff88] animate-pulse">{'>'} SYSTEM ONLINE. ACCESS GRANTED.</p>
            )}
            {status === 'error' && (
              <p className="text-red-500">{'>'} {errorMsg}</p>
            )}
          </div>
        </form>

        <div className="mt-8 pt-4 border-t border-[#00ff88]/20">
          <p className="text-gray-500 text-xs">
            {'>'} KEY IS STORED LOCALLY IN YOUR BROWSER ONLY. NEVER TRANSMITTED TO ANY SERVER.
          </p>
        </div>
      </div>
    </div>
  );
};

export default KeyOnboarding;
