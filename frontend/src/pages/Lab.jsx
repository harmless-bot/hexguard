import React from 'react';
import HexEncoder from '../components/lab/HexEncoder';
import AttackAnalyzer from '../components/lab/AttackAnalyzer';
import AttackConstructor from '../components/lab/AttackConstructor';
import DefenceAdvisor from '../components/lab/DefenceAdvisor';
import ModelExplorer from '../components/lab/ModelExplorer';
import DetectionComparator from '../components/lab/DetectionComparator';
import MedicalVLMSimulator from '../components/lab/MedicalVLMSimulator';
import { Activity } from 'lucide-react';

const Lab = () => {
  return (
    <div className="max-w-6xl mx-auto py-8">
      <header className="mb-12 border-b border-[#00ff88]/30 pb-8">
        <h1 className="text-4xl md:text-5xl mb-4 text-[#00ff88] flex items-center gap-4">
          <Activity size={40} className="animate-pulse" />
          INTERACTIVE SECURITY LAB
        </h1>
        <p className="text-gray-400 font-sans tracking-widest text-lg">
          HEX_INJEC: REAL-TIME SIMULATION & ANALYSIS SUITE
        </p>
      </header>
      
      <div className="flex flex-col gap-12">
        <HexEncoder />
        <AttackAnalyzer />
        <AttackConstructor />
        <DefenceAdvisor />
        <ModelExplorer />
        <DetectionComparator />
        <MedicalVLMSimulator />
      </div>
    </div>
  );
};

export default Lab;
