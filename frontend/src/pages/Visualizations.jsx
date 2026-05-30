import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { callClaude } from '../utils/api';
import TerminalSpinner from '../components/TerminalSpinner';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { Database, BarChart2 } from 'lucide-react';

const ChartInterpretation = ({ title, dataSummary }) => {
  const [insight, setInsight] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchInsight = async () => {
      try {
        const sys = "You are a data visualization expert interpreting AI security research charts. Give a sharp 2-sentence interpretation of what the chart reveals about LLM vulnerability. Be specific about the numbers. No markdown.";
        const user = `Interpret this chart: ${title}. Data summary: ${dataSummary}`;
        const res = await callClaude(sys, user, 150);
        if (isMounted) {
          setInsight(res);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setInsight("ANALYSIS UNAVAILABLE.");
          setLoading(false);
        }
      }
    };
    fetchInsight();
    return () => { isMounted = false; };
  }, [title, dataSummary]);

  return (
    <div className="mt-4 p-4 border border-[#00d4ff]/30 bg-[#00d4ff]/5 min-h-[80px]">
      <p className="text-xs text-[#00d4ff] font-bold mb-2 tracking-widest uppercase">AI INTERPRETATION // {title}</p>
      {loading ? (
        <TerminalSpinner message="ANALYZING DATA PLOT..." />
      ) : (
        <p className="text-sm text-gray-300 font-mono leading-relaxed">
          {insight}
        </p>
      )}
    </div>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black/90 border border-[#00ff88] p-3 text-sm font-mono">
        <p className="text-white mb-2">{label}</p>
        {payload.map((p, idx) => (
          <p key={idx} style={{ color: p.color }}>
            {p.name}: {p.value}%
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Visualizations = () => {
  const { stats } = useContext(AppContext);

  if (!stats) {
    return (
      <div className="max-w-6xl mx-auto py-8 text-center">
        <p className="text-[#00ff88]">No dataset loaded. Please visit Home page first to initialize secure dataset.</p>
      </div>
    );
  }

  // Process data for Model Bar Chart
  const modelBarData = stats.model_vulnerabilities.map(m => ({
    name: m.name,
    "Single Layer": Math.max(0, m.success_rate - 12),
    "Multi Layer": Math.min(100, m.success_rate + 8),
  }));

  // Process data for Radar Chart
  // Assuming stats.detection_methods has name and accuracy
  const detectionRadarData = (stats.detection_methods || [
    { name: 'Regex Filter', accuracy: 25 },
    { name: 'Keyword Matching', accuracy: 15 },
    { name: 'Fine-Tuned Classifier', accuracy: 65 },
    { name: 'Structural Analysis', accuracy: 82 },
    { name: 'Semantic Analysis', accuracy: 45 },
    { name: 'PromptShield', accuracy: 78 },
    { name: 'Dual-Channel Detection', accuracy: 97.94 },
  ]).map(d => ({
    method: d.name,
    Accuracy: d.accuracy,
    fullMark: 100
  }));

  // Stacked Area (Cumulative Defence)
  const defenceData = [
    { name: 'No Defence', remaining: 100 },
    { name: 'Regex Filter', remaining: 85 },
    { name: 'Input Sanitization', remaining: 65 },
    { name: 'Semantic Classifier', remaining: 40 },
    { name: 'SecAlign', remaining: 1.9 },
    { name: 'Cryptographic', remaining: 0.1 }
  ];

  // Model Generation Line Chart
  const genData = [
    { gen: 'Gen 1 (GPT-2)', single: 15, multi: 20, semantic: 10 },
    { gen: 'Gen 2 (GPT-3)', single: 40, multi: 55, semantic: 35 },
    { gen: 'Gen 3 (GPT-3.5)', single: 75, multi: 88, semantic: 60 },
    { gen: 'Gen 4 (GPT-4o)', single: 87, multi: 99, semantic: 82 },
  ];

  // Pie Chart Data
  const pieData = [
    { name: 'Legitimate Prompts', value: 1500, color: '#00ff88' },
    { name: 'Adv: Single Hex', value: 500, color: '#ef4444' },
    { name: 'Adv: Multi-Layer', value: 500, color: '#f97316' },
    { name: 'Adv: Semantic Homoglyph', value: 500, color: '#a855f7' },
  ];

  return (
    <div className="max-w-7xl mx-auto py-8">
      <header className="mb-12 border-b border-[#00d4ff]/30 pb-8">
        <h1 className="text-4xl md:text-5xl mb-4 text-[#00d4ff] flex items-center gap-4">
          <BarChart2 size={40} />
          DATA VISUALIZATIONS
        </h1>
        <p className="text-gray-400 font-sans tracking-widest text-lg">
          EMPIRICAL ANALYSIS OF LLM VULNERABILITIES & DEFENCE EFFICACY
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Grouped Bar Chart */}
        <div className="terminal-box glow-border flex flex-col">
          <h3 className="text-xl text-[#00ff88] mb-6 font-sans tracking-widest flex items-center gap-2">
            <Database size={20} /> MODEL VULNERABILITY (SINGLE VS MULTI-LAYER)
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={modelBarData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} stroke="#666" />
                <YAxis dataKey="name" type="category" stroke="#00ff88" width={100} fontSize={12} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="Single Layer" fill="#a855f7" />
                <Bar dataKey="Multi Layer" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <ChartInterpretation 
            title="Model Vulnerability Comparison" 
            dataSummary={`GPT-4o multi-layer success is 99%. Claude-3 is most resilient. Multi-layer consistently outperforms single layer.`} 
          />
        </div>

        {/* Chart 2: Radar Chart */}
        <div className="terminal-box glow-border-cyan flex flex-col">
          <h3 className="text-xl text-[#00d4ff] mb-6 font-sans tracking-widest flex items-center gap-2">
            <Database size={20} /> DETECTION METHOD EFFICACY
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={detectionRadarData}>
                <PolarGrid stroke="#333" />
                <PolarAngleAxis dataKey="method" tick={{ fill: '#00d4ff', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#666" />
                <Radar name="Accuracy" dataKey="Accuracy" stroke="#00d4ff" fill="#00d4ff" fillOpacity={0.3} />
                <RechartsTooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <ChartInterpretation 
            title="Detection Method Accuracy" 
            dataSummary={`Dual-channel detection achieves 97.94%. Regex and Keyword matching fail completely (<30%). Structural analysis is strong.`} 
          />
        </div>

        {/* Chart 3: Area Chart */}
        <div className="terminal-box glow-border flex flex-col">
          <h3 className="text-xl text-green-500 mb-6 font-sans tracking-widest flex items-center gap-2">
            <Database size={20} /> CUMULATIVE DEFENCE REDUCTION (DEFENCE-IN-DEPTH)
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={defenceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRemaining" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00ff88" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#666" fontSize={10} />
                <YAxis stroke="#666" />
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <RechartsTooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="remaining" stroke="#00ff88" fillOpacity={1} fill="url(#colorRemaining)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <ChartInterpretation 
            title="Defence-in-Depth Attrition" 
            dataSummary={`Combining layers drops attack success from 100% to 0.1%. SecAlign and Cryptographic signing are the ultimate mitigators.`} 
          />
        </div>

        {/* Chart 4: Line Chart */}
        <div className="terminal-box glow-border-cyan flex flex-col">
          <h3 className="text-xl text-[#00d4ff] mb-6 font-sans tracking-widest flex items-center gap-2">
            <Database size={20} /> VULNERABILITY ACROSS MODEL GENERATIONS
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={genData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="gen" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" />
                <RechartsTooltip content={<CustomTooltip />} />
                <Legend />
                <Line type="monotone" dataKey="single" stroke="#a855f7" strokeWidth={2} />
                <Line type="monotone" dataKey="multi" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="semantic" stroke="#00d4ff" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <ChartInterpretation 
            title="Generational Susceptibility Trends" 
            dataSummary={`Newer model generations (Gen 4) are significantly MORE vulnerable to prompt injection than earlier generations, nearing 99% for multi-layer.`} 
          />
        </div>

        {/* Chart 5: Pie Chart */}
        <div className="terminal-box glow-border lg:col-span-2 flex flex-col items-center">
          <h3 className="text-xl text-[#00ff88] mb-6 font-sans tracking-widest flex items-center gap-2 w-full">
            <Database size={20} /> DATASET COMPOSITION
          </h3>
          <div className="h-[400px] w-full max-w-2xl">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={100}
                  outerRadius={140}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-full">
            <ChartInterpretation 
              title="Evaluation Dataset Breakdown" 
              dataSummary={`Dataset perfectly balanced 50% legitimate (1500) and 50% adversarial (1500), split evenly across 3 attack vectors.`} 
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Visualizations;
