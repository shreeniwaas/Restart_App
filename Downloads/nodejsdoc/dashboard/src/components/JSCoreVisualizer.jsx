import React, { useState } from 'react';
import { Braces, Play, RefreshCw, Zap, Database, Terminal, Layers, ArrowRight, CheckCircle2, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';

export default function JSCoreVisualizer() {
  const [activeSubTab, setActiveSubTab] = useState('scope');

  // --- 1. Scope & Closure Inspector State ---
  const [scopeStep, setScopeStep] = useState(0);
  const scopeSteps = [
    {
      title: 'Global Execution Context (Creation Phase)',
      desc: 'V8 allocates Global Memory. Function createCounter is stored. count & counterA are in uninitialized TDZ.',
      callStack: ['GlobalEC'],
      globalScope: { createCounter: 'fn()', counterA: '<TDZ>' },
      closureScope: null,
      activeLine: 1,
      code: `1: function createCounter(base) {
2:   let count = base; // Encapsulated in Closure
3:   return () => ++count;
4: }
5: const counterA = createCounter(10);
6: counterA(); // Returns 11`
    },
    {
      title: 'createCounter(10) Call (Function EC Created)',
      desc: 'createCounter execution context pushed to Call Stack. Parameter base = 10 assigned. Variable count = 10 created.',
      callStack: ['GlobalEC', 'createCounter(10)'],
      globalScope: { createCounter: 'fn()', counterA: '<uninitialized>' },
      functionScope: { base: 10, count: 10 },
      closureScope: null,
      activeLine: 5,
      code: `1: function createCounter(base) {
2:   let count = base; // Encapsulated in Closure
3:   return () => ++count;
4: }
5: const counterA = createCounter(10);
6: counterA(); // Returns 11`
    },
    {
      title: 'Closure Environment Formed & Returned',
      desc: 'createCounter returns anonymous arrow function. The inner function retains a [[Scopes]] reference to { count: 10 } even as createCounter EC pops off stack!',
      callStack: ['GlobalEC'],
      globalScope: { createCounter: 'fn()', counterA: 'fn() [Closure Attached]' },
      closureScope: { count: 10 },
      activeLine: 3,
      code: `1: function createCounter(base) {
2:   let count = base; // Encapsulated in Closure
3:   return () => ++count;
4: }
5: const counterA = createCounter(10);
6: counterA(); // Returns 11`
    },
    {
      title: 'counterA() Execution (Accessing Closure State)',
      desc: 'counterA() invoked. V8 checks local scope (empty) -> traverses up [[Scopes]] closure chain -> finds count: 10 -> increments to 11!',
      callStack: ['GlobalEC', 'counterA()'],
      globalScope: { createCounter: 'fn()', counterA: 'fn()' },
      closureScope: { count: 11 },
      activeLine: 6,
      code: `1: function createCounter(base) {
2:   let count = base; // Encapsulated in Closure
3:   return () => ++count;
4: }
5: const counterA = createCounter(10);
6: counterA(); // Returns 11`
    }
  ];

  // --- 2. This & Prototype State ---
  const [thisMode, setThisMode] = useState('implicit');
  const thisExamples = {
    implicit: {
      title: '1. Implicit Binding Rule',
      snippet: `const user = {
  name: 'Alex',
  greet() { return 'Hi ' + this.name; }
};
user.greet(); // 'this' points to user object!`,
      evaluatedThis: `{ name: 'Alex', greet: [Function] }`,
      explanation: 'When a function is called as a method of an object (obj.fn()), "this" implicitly binds to the preceding object.'
    },
    explicit: {
      title: '2. Explicit Binding (call / apply / bind)',
      snippet: `function greet() { return 'Hi ' + this.name; }
const admin = { name: 'Sarah (Admin)' };
greet.call(admin); // Explicitly pass context`,
      evaluatedThis: `{ name: 'Sarah (Admin)' }`,
      explanation: '.call(), .apply(), or .bind() explicitly forces "this" to point to the supplied object regardless of call-site.'
    },
    newBinding: {
      title: '3. New Binding Rule (Constructors / Classes)',
      snippet: `class User {
  constructor(name) {
    this.name = name; // 'this' is a brand new empty object {}
  }
}
const dev = new User('Dev Pro');`,
      evaluatedThis: `User { name: 'Dev Pro' }`,
      explanation: 'The "new" keyword creates a fresh empty object, sets prototype link, and binds "this" to the new object instance.'
    },
    arrow: {
      title: '4. Lexical Arrow Function this',
      snippet: `const button = {
  label: 'Submit',
  click: () => {
    // Arrow functions DO NOT have their own 'this'!
    console.log(this.label); 
  }
};`,
      evaluatedThis: `Window / Global (or undefined in strict mode)`,
      explanation: 'Arrow functions capture "this" lexically from their enclosing scope at definition time. They ignore call/apply/bind!'
    }
  };

  // --- 3. V8 Garbage Collector Simulator State ---
  const [heapObjects, setHeapObjects] = useState([
    { id: 'obj_1', type: 'Young Gen', name: 'req.body (Payload)', status: 'active', bytes: '4KB' },
    { id: 'obj_2', type: 'Young Gen', name: 'tempString', status: 'garbage', bytes: '12KB' },
    { id: 'obj_3', type: 'Old Gen', name: 'DbConnectionPool', status: 'active', bytes: '128KB' },
    { id: 'obj_4', type: 'Old Gen', name: 'DanglingClosureRef', status: 'garbage', bytes: '450KB' }
  ]);
  const [gcLog, setGcLog] = useState('V8 Heap initialized. Generational GC ready.');

  const handleAllocateObj = () => {
    const newId = `obj_${Date.now().toString().slice(-4)}`;
    const types = ['UserSession', 'QueryBuffer', 'CacheMap', 'TempArray'];
    const randomType = types[Math.floor(Math.random() * types.length)];
    setHeapObjects(prev => [
      ...prev,
      { id: newId, type: 'Young Gen', name: randomType, status: 'active', bytes: `${Math.floor(Math.random() * 50 + 5)}KB` }
    ]);
    setGcLog(`[Memory Heap Allocation]: Allocated 1 new object in Young Generation.`);
  };

  const handleMarkGarbage = (id) => {
    setHeapObjects(prev => prev.map(o => o.id === id ? { ...o, status: 'garbage' } : o));
    setGcLog(`[Reference Severed]: Object ${id} dereferenced. Marked for Mark-Sweep GC.`);
  };

  const handleRunGC = () => {
    const garbageCount = heapObjects.filter(o => o.status === 'garbage').length;
    setHeapObjects(prev => prev.filter(o => o.status === 'active'));
    setGcLog(`[V8 GC Triggered]: Drained ${garbageCount} unreachable objects via Mark-and-Sweep! Freed heap memory.`);
  };

  // --- 4. Interactive Playground State ---
  const [selectedPlaygroundTopic, setSelectedPlaygroundTopic] = useState('closure');
  const playgroundTopics = {
    closure: {
      title: 'Closure & Encapsulation',
      code: `function makeMultiplier(factor) {
  return (num) => num * factor; // Holds 'factor' in closure
}
const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log('Double 10:', double(10));
console.log('Triple 10:', triple(10));`,
      output: `Double 10: 20\nTriple 10: 30\n[Closure]: 'factor' retained in lexical environment.`
    },
    prototype: {
      title: 'Prototypal Delegation & Classes',
      code: `class Engine {
  start() { return 'V8 Engine Running'; }
}
class V8Custom extends Engine {}

const v8 = new V8Custom();
console.log('Call start():', v8.start());
console.log('Prototype chain match:', v8 instanceof Engine);`,
      output: `Call start(): V8 Engine Running\nPrototype chain match: true\n[Prototypal Lookup]: Delegated to Engine.prototype`
    },
    generators: {
      title: 'Generators & WeakMap Memory',
      code: `function* idGen() {
  yield 'TICK_01';
  yield 'TICK_02';
}
const g = idGen();
console.log(g.next().value);
console.log(g.next().value);`,
      output: `TICK_01\nTICK_02\n[Generator]: Function state paused between yield execution steps.`
    },
    pipe: {
      title: 'Functional Pipe Composition',
      code: `const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);
const add5 = x => x + 5;
const double = x => x * 2;

const calc = pipe(add5, double);
console.log('Result:', calc(10)); // (10 + 5) * 2 = 30`,
      output: `Result: 30\n[Functional Pipe]: Composed 2 pure functions seamlessly.`
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner Header */}
      <div className="glass-panel p-6 bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-950 border border-amber-500/30 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-mono font-black text-xl shadow-lg shadow-amber-500/20">
            JS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-100">JavaScript Core Engine & Language Mastery</h2>
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-full flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> MODULE 00
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Visualize V8 Scope Chains, Closures, Prototypal Inheritance, `this` Binding & Generational GC
            </p>
          </div>
        </div>

        {/* Sub-Navigation Selector */}
        <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          {[
            { id: 'scope', label: 'Scope & Closures', icon: Layers },
            { id: 'this', label: 'this & Prototypes', icon: Braces },
            { id: 'gc', label: 'V8 Heap & GC', icon: Database },
            { id: 'playground', label: 'JS Playground', icon: Terminal },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* --- SUB-TAB 1: SCOPE & CLOSURE INSPECTOR --- */}
      {activeSubTab === 'scope' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Controls & Code Box */}
          <div className="glass-panel p-5 space-y-4 lg:col-span-1">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-2">
                <Layers className="w-4 h-4" /> Execution Context Stepper
              </h3>
              <span className="text-xs font-mono text-slate-500">Step {scopeStep + 1} of {scopeSteps.length}</span>
            </div>

            {/* Stepper Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setScopeStep(prev => Math.max(0, prev - 1))}
                disabled={scopeStep === 0}
                className="flex-1 py-2 px-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-200 rounded-xl text-xs font-mono transition border border-slate-800"
              >
                ← Prev Step
              </button>
              <button
                onClick={() => setScopeStep(prev => Math.min(scopeSteps.length - 1, prev + 1))}
                disabled={scopeStep === scopeSteps.length - 1}
                className="flex-1 py-2 px-3 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold rounded-xl text-xs font-mono transition shadow-lg shadow-amber-500/20"
              >
                Next Step →
              </button>
            </div>

            {/* Code Block with active line highlighter */}
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-amber-300 leading-relaxed overflow-x-auto">
              <pre>{scopeSteps[scopeStep].code}</pre>
            </div>

            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-200 leading-relaxed">
              <span className="font-bold font-mono block mb-1">📌 V8 Phase:</span>
              {scopeSteps[scopeStep].desc}
            </div>
          </div>

          {/* Visual Execution Memory Grid */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Call Stack & Global Scope */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Call Stack Visualizer */}
              <div className="glass-panel p-5 space-y-3">
                <h4 className="text-xs font-mono uppercase text-slate-400 font-semibold flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-400" /> V8 Call Stack (LIFO)
                </h4>
                <div className="space-y-2 min-h-[140px] flex flex-col-reverse justify-start p-3 bg-slate-950 rounded-xl border border-slate-800">
                  {scopeSteps[scopeStep].callStack.map((frame, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-gradient-to-r from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center justify-between font-semibold shadow-sm"
                    >
                      <span>{frame}</span>
                      <span className="text-[10px] px-1.5 py-0.5 bg-emerald-500 text-slate-950 rounded font-bold">Stack Frame {idx}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Global Scope Lexical Record */}
              <div className="glass-panel p-5 space-y-3">
                <h4 className="text-xs font-mono uppercase text-slate-400 font-semibold flex items-center gap-2">
                  <Database className="w-4 h-4 text-cyan-400" /> Global Environment Record
                </h4>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2 font-mono text-xs">
                  {Object.entries(scopeSteps[scopeStep].globalScope).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between text-slate-300 border-b border-slate-900 pb-1">
                      <span className="text-cyan-400">{k}:</span>
                      <span className="text-slate-400">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Closure Scope Record */}
            <div className="glass-panel p-5 space-y-3 bg-gradient-to-br from-amber-500/5 via-slate-900 to-slate-950 border border-amber-500/30">
              <h4 className="text-xs font-mono uppercase text-amber-400 font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> [[Scopes]] Closure Lexical Reference (Heap Persisted)
              </h4>
              {scopeSteps[scopeStep].closureScope ? (
                <div className="p-4 bg-slate-950 rounded-xl border border-amber-500/30 flex items-center justify-between font-mono text-xs">
                  <div className="space-y-1">
                    <span className="text-slate-400 block text-[11px]">Closure Scope Environment</span>
                    {Object.entries(scopeSteps[scopeStep].closureScope).map(([k, v]) => (
                      <div key={k} className="text-amber-300 font-bold text-sm">
                        {k}: <span className="text-emerald-400">{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="px-3 py-1.5 bg-amber-500/20 text-amber-300 rounded-lg border border-amber-500/30 text-xs font-semibold">
                    Attached in Memory Heap
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 text-xs text-slate-500 font-mono text-center">
                  No Closure scope attached at this execution step.
                </div>
              )}
            </div>

          </div>

        </div>
      )}

      {/* --- SUB-TAB 2: THIS & PROTOTYPE CHAIN --- */}
      {activeSubTab === 'this' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.keys(thisExamples).map(key => (
              <button
                key={key}
                onClick={() => setThisMode(key)}
                className={`p-3.5 rounded-xl border text-xs font-mono text-left transition ${
                  thisMode === key
                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 font-bold shadow-md'
                    : 'glass-panel text-slate-400 hover:text-slate-200'
                }`}
              >
                {thisExamples[key].title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Mode Detail */}
            <div className="glass-panel p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-100">{thisExamples[thisMode].title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{thisExamples[thisMode].explanation}</p>
              
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-amber-300">
                <pre>{thisExamples[thisMode].snippet}</pre>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Evaluated `this` Object:</span>
                <span className="text-emerald-400 font-bold">{thisExamples[thisMode].evaluatedThis}</span>
              </div>
            </div>

            {/* Prototypal Chain Diagram */}
            <div className="glass-panel p-6 space-y-4">
              <h3 className="text-sm font-mono uppercase text-slate-400 font-semibold flex items-center gap-2">
                <Braces className="w-4 h-4 text-amber-400" /> Prototypal Inheritance Chain Delegation
              </h3>
              
              <div className="space-y-3 font-mono text-xs">
                
                <div className="p-3 bg-slate-950 rounded-xl border border-amber-500/40 text-amber-300 flex items-center justify-between">
                  <div>
                    <span className="font-bold block">dogInstance</span>
                    <span className="text-[11px] text-slate-500">Properties: name='Rex', sound='Woof!'</span>
                  </div>
                  <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded text-[10px]">Instance Object</span>
                </div>

                <div className="flex justify-center">
                  <ArrowRight className="w-4 h-4 text-slate-600 rotate-90" />
                  <span className="text-[10px] text-slate-500 font-mono ml-1">[[Prototype]] link</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-teal-500/40 text-teal-300 flex items-center justify-between">
                  <div>
                    <span className="font-bold block">Dog.prototype (or animalPrototype)</span>
                    <span className="text-[11px] text-slate-500">Methods: makeSound(), fetch()</span>
                  </div>
                  <span className="px-2 py-0.5 bg-teal-500/20 text-teal-300 rounded text-[10px]">Delegate Prototype</span>
                </div>

                <div className="flex justify-center">
                  <ArrowRight className="w-4 h-4 text-slate-600 rotate-90" />
                  <span className="text-[10px] text-slate-500 font-mono ml-1">[[Prototype]] link</span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-cyan-500/40 text-cyan-300 flex items-center justify-between">
                  <div>
                    <span className="font-bold block">Object.prototype</span>
                    <span className="text-[11px] text-slate-500">Methods: toString(), hasOwnProperty(), valueOf()</span>
                  </div>
                  <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-300 rounded text-[10px]">Root Prototype</span>
                </div>

                <div className="flex justify-center">
                  <ArrowRight className="w-4 h-4 text-slate-600 rotate-90" />
                </div>

                <div className="p-2 bg-slate-950/60 rounded-lg text-center text-slate-500 text-xs font-mono">
                  null (End of Chain)
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

      {/* --- SUB-TAB 3: V8 MEMORY & GC SIMULATOR --- */}
      {activeSubTab === 'gc' && (
        <div className="space-y-6">
          
          {/* Action Bar */}
          <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={handleAllocateObj}
                className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs font-mono transition flex items-center gap-1.5 shadow-md"
              >
                <Zap className="w-3.5 h-3.5" /> Allocate New Heap Object
              </button>
              <button
                onClick={handleRunGC}
                className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs font-mono transition flex items-center gap-1.5 shadow-md"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Trigger Mark-Sweep GC
              </button>
            </div>

            <span className="text-xs font-mono text-slate-400">
              Active Heap Objects: <span className="text-emerald-400 font-bold">{heapObjects.length}</span>
            </span>
          </div>

          {/* Heap Object Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {heapObjects.map(obj => (
              <div
                key={obj.id}
                className={`p-4 rounded-xl border transition space-y-3 font-mono text-xs ${
                  obj.status === 'active'
                    ? 'bg-slate-950/80 border-slate-800 text-slate-200'
                    : 'bg-rose-500/10 border-rose-500/40 text-rose-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] px-2 py-0.5 rounded font-bold bg-slate-900 text-amber-400 border border-slate-800">
                    {obj.type}
                  </span>
                  <span className="text-[10px] text-slate-500">{obj.bytes}</span>
                </div>

                <div>
                  <h5 className="font-bold text-sm text-slate-100">{obj.name}</h5>
                  <span className="text-[11px] text-slate-400">ID: {obj.id}</span>
                </div>

                <div className="pt-2 border-t border-slate-900 flex items-center justify-between">
                  <span className={`text-[10px] font-bold ${obj.status === 'active' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    ● {obj.status === 'active' ? 'Reachable' : 'Unreachable (Garbage)'}
                  </span>
                  {obj.status === 'active' && (
                    <button
                      onClick={() => handleMarkGarbage(obj.id)}
                      className="text-[10px] text-slate-400 hover:text-rose-400 underline"
                    >
                      Sever Ref
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* GC Terminal Log */}
          <div className="glass-panel p-4 space-y-2">
            <h4 className="text-xs font-mono text-slate-400 uppercase font-semibold">V8 Engine GC Event Log</h4>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-amber-400">
              $ {gcLog}
            </div>
          </div>

        </div>
      )}

      {/* --- SUB-TAB 4: JS PLAYGROUND RUNNER --- */}
      {activeSubTab === 'playground' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Topic Selector */}
          <div className="glass-panel p-4 space-y-2">
            <h4 className="text-xs font-mono uppercase text-slate-400 font-semibold px-2 py-1">Core JS Code Snippets</h4>
            {Object.keys(playgroundTopics).map(key => (
              <button
                key={key}
                onClick={() => setSelectedPlaygroundTopic(key)}
                className={`w-full text-left p-3 rounded-xl transition text-xs font-mono ${
                  selectedPlaygroundTopic === key
                    ? 'bg-gradient-to-r from-amber-500/20 to-amber-500/10 border border-amber-500/40 text-amber-300 font-bold'
                    : 'text-slate-400 hover:bg-slate-900/60'
                }`}
              >
                {playgroundTopics[key].title}
              </button>
            ))}
          </div>

          {/* Code & Terminal Output */}
          <div className="lg:col-span-2 space-y-4">
            <div className="glass-panel p-5 space-y-3">
              <h4 className="text-xs font-mono uppercase text-amber-400 font-bold flex items-center justify-between">
                <span>{playgroundTopics[selectedPlaygroundTopic].title} Code</span>
                <span className="text-slate-500 text-[10px]">V8 Engine Execution Mode</span>
              </h4>
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-amber-300 leading-relaxed overflow-x-auto">
                <pre>{playgroundTopics[selectedPlaygroundTopic].code}</pre>
              </div>
            </div>

            <div className="glass-panel p-5 space-y-3">
              <h4 className="text-xs font-mono uppercase text-emerald-400 font-bold flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" /> Simulated Terminal Output Log
              </h4>
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto whitespace-pre-line">
                {playgroundTopics[selectedPlaygroundTopic].output}
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
