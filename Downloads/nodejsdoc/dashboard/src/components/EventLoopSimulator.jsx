import React, { useState } from 'react';
import { Play, RotateCcw, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

export default function EventLoopSimulator() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = [
    {
      title: 'Phase 0: Main Thread Execution (Call Stack)',
      activeArea: 'stack',
      description: 'V8 executes synchronous code line-by-line. Asynchronous callbacks are registered with Libuv.',
      consoleOutput: '1. [Main Stack] Synchronous code executing...',
      activePhase: null
    },
    {
      title: 'Microtask Queue 1: process.nextTick Queue',
      activeArea: 'microtask-nexttick',
      description: 'Callstack empties. Node.js immediately drains the highest priority microtask queue: process.nextTick() callbacks.',
      consoleOutput: '2. [Microtask] process.nextTick() callback executed!',
      activePhase: 'Microtask Phase'
    },
    {
      title: 'Microtask Queue 2: Promise.then / async / await',
      activeArea: 'microtask-promise',
      description: 'Next, all fulfilled Promise.then() and async/await microtasks are drained from the queue.',
      consoleOutput: '3. [Microtask] Promise.then() resolved payload!',
      activePhase: 'Promise Queue'
    },
    {
      title: 'Phase 1: Timers Phase (Libuv)',
      activeArea: 'timers',
      description: 'The Event Loop enters Phase 1. Executes callbacks scheduled by setTimeout() and setInterval() whose threshold has elapsed.',
      consoleOutput: '4. [Timers Phase] setTimeout(fn, 0) callback executed!',
      activePhase: 'Timers Phase'
    },
    {
      title: 'Phase 4: Poll Phase (I/O & HTTP)',
      activeArea: 'poll',
      description: 'Retrieves new I/O events (HTTP requests, Database TCP sockets, File System reads).',
      consoleOutput: '5. [Poll Phase] Incoming HTTP Request / DB Socket payload received!',
      activePhase: 'Poll Phase'
    },
    {
      title: 'Phase 5: Check Phase (setImmediate)',
      activeArea: 'check',
      description: 'Executes setImmediate() callbacks immediately after the Poll phase completes.',
      consoleOutput: '6. [Check Phase] setImmediate() callback executed!',
      activePhase: 'Check Phase'
    }
  ];

  const handleNext = () => {
    setStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0));
  };

  const handleReset = () => {
    setStep(0);
    setIsPlaying(false);
  };

  const current = steps[step];

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md">
              LIBUV EVENT LOOP
            </span>
            <h2 className="text-2xl font-bold text-slate-100">Interactive Node.js Event Loop Engine</h2>
          </div>
          <p className="text-slate-400 text-sm mt-1">
            Simulate how V8 Call Stack, Microtasks, and the 6 Libuv Event Loop phases process asynchronous tasks.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium rounded-xl border border-slate-700 transition"
          >
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-emerald-500/20 transition"
          >
            {step === steps.length - 1 ? 'Restart Simulation' : 'Next Step'} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Visual Phases Diagram */}
        <div className="lg:col-span-2 glass-panel p-6 space-y-6">
          <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-2">
            <Zap className="w-4 h-4 text-emerald-400" /> Libuv Execution Phases Matrix
          </h3>

          {/* Microtask Queue Box */}
          <div className={`p-4 rounded-xl border transition-all ${
            current.activeArea?.startsWith('microtask') 
              ? 'bg-purple-950/40 border-purple-500 shadow-lg shadow-purple-500/10' 
              : 'bg-slate-900/50 border-slate-800'
          }`}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-mono font-bold text-purple-400 flex items-center gap-1.5">
                🔥 Microtask Queues (Drained AFTER EVERY SINGLE PHASE!)
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className={`p-2.5 rounded-lg border ${
                current.activeArea === 'microtask-nexttick' ? 'bg-purple-500/20 border-purple-400 text-purple-200 font-bold' : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}>
                process.nextTick() Queue
              </div>
              <div className={`p-2.5 rounded-lg border ${
                current.activeArea === 'microtask-promise' ? 'bg-purple-500/20 border-purple-400 text-purple-200 font-bold' : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}>
                Promise.then / async await
              </div>
            </div>
          </div>

          {/* 6 Event Loop Phases */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
            <div className={`p-4 rounded-xl border transition-all ${
              current.activeArea === 'timers' ? 'bg-emerald-950/50 border-emerald-400 text-emerald-100 shadow-md shadow-emerald-500/20' : 'bg-slate-900/40 border-slate-800 text-slate-400'
            }`}>
              <div className="font-bold text-emerald-400 mb-1">1. Timers Phase</div>
              <div>setTimeout() / setInterval()</div>
            </div>

            <div className={`p-4 rounded-xl border transition-all ${
              current.activeArea === 'pending' ? 'bg-emerald-950/50 border-emerald-400 text-emerald-100' : 'bg-slate-900/40 border-slate-800 text-slate-400'
            }`}>
              <div className="font-bold text-slate-300 mb-1">2. Pending Callbacks</div>
              <div>Deferred I/O callbacks</div>
            </div>

            <div className={`p-4 rounded-xl border transition-all ${
              current.activeArea === 'poll' ? 'bg-cyan-950/50 border-cyan-400 text-cyan-100 shadow-md shadow-cyan-500/20' : 'bg-slate-900/40 border-slate-800 text-slate-400'
            }`}>
              <div className="font-bold text-cyan-400 mb-1">3. Poll Phase (Core)</div>
              <div>Incoming HTTP, Socket & DB events</div>
            </div>

            <div className={`p-4 rounded-xl border transition-all ${
              current.activeArea === 'check' ? 'bg-teal-950/50 border-teal-400 text-teal-100 shadow-md shadow-teal-500/20' : 'bg-slate-900/40 border-slate-800 text-slate-400'
            }`}>
              <div className="font-bold text-teal-400 mb-1">4. Check Phase</div>
              <div>setImmediate() callbacks</div>
            </div>
          </div>
        </div>

        {/* Right Column: Step Explanation & Console Output */}
        <div className="space-y-6">
          
          {/* Step Detail Card */}
          <div className="glass-panel p-6 space-y-3 border-emerald-500/30">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold">
              Step {step + 1} of {steps.length}
            </span>
            <h4 className="text-lg font-bold text-slate-100">{current.title}</h4>
            <p className="text-sm text-slate-300 leading-relaxed">{current.description}</p>
          </div>

          {/* Simulated Terminal Window */}
          <div className="glass-panel p-5 bg-slate-950 border-slate-800 font-mono text-xs space-y-2">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-slate-500">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span><span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span><span className="w-2.5 h-2.5 rounded-full bg-green-500"></span> terminal output</span>
              <span>node event-loop.js</span>
            </div>
            <div className="pt-2 text-emerald-400 space-y-1.5">
              {steps.slice(0, step + 1).map((s, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="text-slate-600">$</span>
                  <span>{s.consoleOutput}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
