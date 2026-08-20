import React, { useState } from 'react';
import Navbar from './components/Navbar';
import CurriculumViewer from './components/CurriculumViewer';
import JSBasicsVisualizer from './components/JSBasicsVisualizer';
import JSCoreVisualizer from './components/JSCoreVisualizer';
import EventLoopSimulator from './components/EventLoopSimulator';
import MiddlewareVisualizer from './components/MiddlewareVisualizer';
import SecurityChecklist from './components/SecurityChecklist';

export default function App() {
  const [activeTab, setActiveTab] = useState('curriculum');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Header Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 space-y-8">
        
        {activeTab === 'curriculum' && <CurriculumViewer />}
        {activeTab === 'js-basics' && <JSBasicsVisualizer />}
        {activeTab === 'js-core' && <JSCoreVisualizer />}
        {activeTab === 'event-loop' && <EventLoopSimulator />}
        {activeTab === 'middleware' && <MiddlewareVisualizer />}
        {activeTab === 'security' && <SecurityChecklist />}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/60 py-6 px-6 text-center text-xs text-slate-500 font-mono">
        <p>Node.js & Express.js Zero-to-Advanced Production Masterclass • Antigravity AI</p>
      </footer>
    </div>
  );
}
