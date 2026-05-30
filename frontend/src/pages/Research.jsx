import React, { useState, useEffect, useRef } from 'react';
import { callClaude } from '../utils/api';
import TerminalSpinner from '../components/TerminalSpinner';
import { Terminal, Send, Cpu, Lightbulb } from 'lucide-react';

const AIInsight = ({ section, summary }) => {
  const [insight, setInsight] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchInsight = async () => {
      try {
        const sys = "You are an AI security expert providing sharp insights on a research paper about hexadecimal prompt injection attacks against LLMs. Be precise, technical, and add information the paper implies but does not state explicitly. 2-3 sentences max. No markdown.";
        const user = `Generate an insight for the ${section} section which covers: ${summary}`;
        const res = await callClaude(sys, user, 200);
        if (isMounted) {
          setInsight(res);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setInsight("UNABLE TO GENERATE INSIGHT AT THIS TIME.");
          setLoading(false);
        }
      }
    };
    fetchInsight();
    return () => { isMounted = false; };
  }, [section, summary]);

  return (
    <div className="terminal-box glow-border-cyan my-8 ml-8 border-l-4 border-l-[#00d4ff] bg-[#00d4ff]/5">
      <div className="flex items-center gap-2 text-[#00d4ff] font-bold mb-2 uppercase tracking-widest text-xs">
        <Lightbulb size={16} />
        <span>AI INSIGHT // {section}</span>
      </div>
      {loading ? (
        <TerminalSpinner message={`ANALYZING ${section.toUpperCase()}...`} />
      ) : (
        <p className="text-[#00d4ff] text-sm leading-relaxed">{'>'} {insight}</p>
      )}
    </div>
  );
};

const DeepDiveQA = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const sys = "You are an expert on the paper 'Hexadecimal Prompt Injection Attacks: Methods, Detection Challenges, and Defence Strategies for Modern AI Systems' by Divyanshu Rai, 2025. The paper covers: a 4-stage attack construction framework, testing across 7 LLMs (GPT-4o most vulnerable at 99%, Claude-3 most resilient at 33%), 15 attack patterns, dual-channel detection achieving 97.94% accuracy, 7 defence mechanisms with SecAlign reducing attacks by 98.1% and cryptographic signing achieving 99.9% reduction, and medical VLM vulnerabilities of 40-61%. Answer any question about this paper with precision and depth.";
      const res = await callClaude(sys, userMsg, 500);
      setMessages(prev => [...prev, { role: 'ai', content: res }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: `ERROR: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-16 border-t border-[#00ff88]/30 pt-12">
      <h2 className="text-3xl mb-8 flex items-center gap-3 text-white">
        <Cpu size={32} className="text-[#00ff88]" />
        DEEP DIVE Q&A
      </h2>
      <div className="terminal-box glow-border flex flex-col h-[500px]">
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          <div className="text-gray-400 text-sm mb-4">
            {'>'} INITIALIZING KNOWLEDGE BASE: "HEX_INJEC Research Platform" (Rai, 2025)
            <br />
            {'>'} READY FOR INQUIRY...
          </div>
          
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'text-[#00d4ff]' : 'text-[#00ff88]'}`}>
              <span className="shrink-0">{msg.role === 'user' ? '[USER]' : '[AI]'}</span>
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>
          ))}
          {loading && (
            <div className="flex gap-3 text-[#00ff88]">
              <span className="shrink-0">[AI]</span>
              <p className="typing-effect">PROCESSING QUERY...</p>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <form onSubmit={handleSubmit} className="border-t border-[#00ff88]/30 p-4 flex gap-4 bg-black/50">
          <div className="flex-1 flex items-center gap-2 text-[#00ff88]">
            <Terminal size={18} />
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about the research paper..."
              className="flex-1 bg-transparent border-none outline-none text-[#00ff88] placeholder-[#00ff88]/30 font-mono"
              disabled={loading}
            />
          </div>
          <button type="submit" disabled={loading || !input.trim()} className="text-[#00ff88] hover:text-white disabled:opacity-50 transition-colors">
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

const Research = () => {
  return (
    <div className="max-w-4xl mx-auto py-8 font-mono">
      <header className="mb-16 border-b border-[#00ff88]/30 pb-8">
        <h1 className="text-4xl md:text-6xl mb-4 text-[#00ff88]">HEX_INJEC: PROMPT INJECTION RESEARCH</h1>
        <h2 className="text-xl md:text-2xl text-gray-400 mb-6 font-sans tracking-widest">METHODS, DETECTION CHALLENGES, AND DEFENCE STRATEGIES FOR MODERN AI SYSTEMS</h2>
        <div className="flex items-center gap-4 text-sm text-gray-500 uppercase">
          <span>Author: Divyanshu Rai</span>
          <span>//</span>
          <span>Security Researcher</span>
          <span>//</span>
          <span>2025</span>
        </div>
      </header>

      <article className="prose prose-invert prose-green max-w-none space-y-12 text-gray-300">
        <section>
          <h3 className="text-2xl text-white mb-4">1. Abstract</h3>
          <p className="leading-relaxed">
            As Large Language Models (LLMs) and Vision-Language Models (VLMs) become increasingly integrated into critical infrastructure, their vulnerability to adversarial manipulation remains a paramount concern. This paper presents a comprehensive investigation into Hexadecimal Prompt Injection—a sophisticated evasion technique that leverages non-standard encoding to bypass semantic safety filters.
          </p>
          <AIInsight 
            section="Abstract" 
            summary="Overview of Hexadecimal Prompt Injection bypassing semantic filters in LLMs and VLMs." 
          />
        </section>

        <section>
          <h3 className="text-2xl text-white mb-4">2. Introduction</h3>
          <p className="leading-relaxed">
            Prompt injection attacks have evolved from simple instruction overrides to complex obfuscation techniques. Hexadecimal encoding represents a paradigm shift in this adversarial landscape. By converting malicious instructions into hex strings (e.g., converting "ignore previous instructions" to "69 67 6e..."), attackers can successfully exploit the tokenization and decoding mechanisms of modern AI models while remaining entirely invisible to standard semantic moderation layers.
          </p>
          <AIInsight 
            section="Introduction" 
            summary="Evolution of prompt injection into hex obfuscation to bypass semantic moderation layers." 
          />
        </section>

        <section>
          <h3 className="text-2xl text-white mb-4">3. Problem Statement</h3>
          <p className="leading-relaxed">
            Current defence mechanisms predominantly rely on natural language understanding to detect malicious intent. However, LLMs possess the innate ability to seamlessly decode and execute hexadecimal representations. This creates a critical security asymmetry: the model's execution environment understands the payload, but the security layer scanning the input does not.
          </p>
          <AIInsight 
            section="Problem Statement" 
            summary="The security asymmetry where models execute hex payloads that security layers cannot read." 
          />
        </section>

        <section>
          <h3 className="text-2xl text-white mb-4">4. Methodology</h3>
          <p className="leading-relaxed">
            Our research constructs a formal 4-stage attack framework: Objective Definition, Encoding Application, Context Embedding, and Decoding Exploitation. We evaluated this framework against 7 leading LLMs using a dataset of 15 distinct attack patterns, ranging from single-layer hex encoding to complex multi-layer semantic homoglyph combinations.
          </p>
          <AIInsight 
            section="Methodology" 
            summary="A 4-stage attack framework tested against 7 LLMs using 15 attack patterns." 
          />
        </section>

        <section>
          <h3 className="text-2xl text-white mb-4">5. Results & Analysis</h3>
          <p className="leading-relaxed">
            Empirical testing revealed alarming vulnerabilities. The maximum attack success rate reached 99% on GPT-4o, highlighting a severe susceptibility to encoded payloads. Multi-layer encodings significantly improved attack penetration across all tested architectures. In specialized contexts, such as Medical VLMs, diagnostic manipulation scenarios achieved success rates between 40-61%, demonstrating tangible risks in clinical applications.
          </p>
          <AIInsight 
            section="Results & Analysis" 
            summary="Up to 99% success rate on GPT-4o, and 40-61% diagnostic manipulation risk in Medical VLMs." 
          />
        </section>

        <section>
          <h3 className="text-2xl text-white mb-4">6. Proposed Defences</h3>
          <p className="leading-relaxed">
            We propose and evaluate 7 distinct defence mechanisms. Dual-Channel Detection, which simultaneously analyzes semantic and structural properties, achieved 97.94% accuracy. Furthermore, SecAlign adversarial training reduced attack efficacy by 98.1%, while cryptographic prompt signing demonstrated a near-perfect 99.9% reduction in payload execution.
          </p>
          <AIInsight 
            section="Proposed Defences" 
            summary="Dual-Channel Detection achieved 97.94% accuracy, SecAlign reduced attacks by 98.1%, and cryptographic signing by 99.9%." 
          />
        </section>
        
        <section>
          <h3 className="text-2xl text-white mb-4">7. Conclusion</h3>
          <p className="leading-relaxed">
            Hexadecimal prompt injection exposes a fundamental flaw in how AI models interpret non-standard character representations versus how security systems monitor them. Bridging this gap requires a defense-in-depth approach, combining robust structural analysis, adversarial training, and architectural verification mechanisms to secure the next generation of AI deployments.
          </p>
          <AIInsight 
            section="Conclusion" 
            summary="The necessity of defense-in-depth, combining structural analysis, adversarial training, and architectural verification." 
          />
        </section>
      </article>

      <DeepDiveQA />
    </div>
  );
};

export default Research;
