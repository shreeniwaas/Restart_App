import React, { useState } from 'react';
import { Play, Sparkles, Database, Layers, ArrowRight, CheckCircle2, HelpCircle, RefreshCw, Terminal, Code2 } from 'lucide-react';

export default function JSBasicsVisualizer() {
  const [activeSubTab, setActiveSubTab] = useState('memory');

  // --- 1. Primitive vs Reference Memory State ---
  const [primitiveA, setPrimitiveA] = useState(42);
  const [primitiveB, setPrimitiveB] = useState(42);
  const [refObjA, setRefObjA] = useState({ name: 'Alice', score: 100 });
  const [refObjB, setRefObjB] = useState(refObjA);

  const handleUpdatePrimitive = (val) => {
    setPrimitiveB(val);
  };

  const handleUpdateRef = (val) => {
    const updated = { ...refObjB, score: val };
    setRefObjA(updated);
    setRefObjB(updated);
  };

  // --- 2. Array Methods Pipeline State ---
  const [arrayMethod, setArrayMethod] = useState('map');
  const initialArray = [10, 25, 40, 5];

  const methodDetails = {
    map: {
      name: '.map(x => x * 2)',
      desc: 'Transforms every element by doubling its value, returning a new array of identical length.',
      input: [10, 25, 40, 5],
      output: [20, 50, 80, 10],
      code: `const numbers = [10, 25, 40, 5];\nconst doubled = numbers.map(x => x * 2);`
    },
    filter: {
      name: '.filter(x => x >= 20)',
      desc: 'Filters out items that fail the predicate condition (x >= 20), returning a smaller array.',
      input: [10, 25, 40, 5],
      output: [25, 40],
      code: `const numbers = [10, 25, 40, 5];\nconst filtered = numbers.filter(x => x >= 20);`
    },
    reduce: {
      name: '.reduce((acc, curr) => acc + curr, 0)',
      desc: 'Accumulates array items into a single total sum starting from initial value 0.',
      input: [10, 25, 40, 5],
      output: [80], // Single accumulated result
      code: `const numbers = [10, 25, 40, 5];\nconst sum = numbers.reduce((acc, curr) => acc + curr, 0);`
    }
  };

  // --- 3. Coercion & Equality Sandbox State ---
  const [val1, setVal1] = useState('5');
  const [val2, setVal2] = useState(5);

  // --- 4. Interactive Beginners Snippets ---
  const [activeSnippetKey, setActiveSnippetKey] = useState('variables');
  const snippets = {
    variables: {
      title: 'Variables & Data Types',
      code: `let age = 25; // Reassignable
const name = 'Sarah'; // Constant
const isStudent = true; // Boolean

console.log(\`User \${name} is \${age} years old.\`);`,
      output: `User Sarah is 25 years old.\n[Types]: age (number), name (string), isStudent (boolean)`
    },
    functions: {
      title: 'Functions & Arrow Functions',
      code: `const multiply = (a, b = 2) => a * b;

console.log('multiply(5):', multiply(5));
console.log('multiply(5, 4):', multiply(5, 4));`,
      output: `multiply(5): 10\nmultiply(5, 4): 20\n[Arrow Functions]: Concise return syntax.`
    },
    destructuring: {
      title: 'Object & Array Destructuring',
      code: `const user = { username: 'Alex', role: 'Dev' };
const { username, role } = user;

const colors = ['Red', 'Green', 'Blue'];
const [primary] = colors;

console.log(\`User: \${username}, Primary Color: \${primary}\`);`,
      output: `User: Alex, Primary Color: Red\n[Destructuring]: Unpacked object and array elements cleanly.`
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner Header */}
      <div className="glass-panel p-6 bg-gradient-to-r from-teal-500/10 via-slate-900 to-slate-950 border border-teal-500/30 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-400 text-slate-950 flex items-center justify-center font-mono font-black text-xl shadow-lg shadow-teal-500/20">
            JS0
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-100">JavaScript Scratch Basics (Zero to Hero)</h2>
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30 rounded-full flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> MODULE 00-A
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Master Variables, Primitives vs Objects, Control Flow, Functions, Arrays & Objects from Scratch
            </p>
          </div>
        </div>

        {/* Sub-Navigation Selector */}
        <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          {[
            { id: 'memory', label: 'Stack vs Heap', icon: Database },
            { id: 'arrays', label: 'Array Methods', icon: Layers },
            { id: 'coercion', label: 'Equality & Coercion', icon: Code2 },
            { id: 'playground', label: 'Beginners Sandbox', icon: Terminal },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-teal-400 text-slate-950 font-bold shadow-md'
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

      {/* --- SUB-TAB 1: STACK VS HEAP MEMORY --- */}
      {activeSubTab === 'memory' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Primitive Stack Copy Box */}
          <div className="glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-mono uppercase text-teal-400 font-bold flex items-center gap-2">
                <Database className="w-4 h-4" /> Primitive Allocation (Stack Memory)
              </h3>
              <span className="text-[10px] px-2 py-0.5 bg-teal-500/20 text-teal-300 rounded font-mono">Passed BY VALUE</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Primitives (numbers, strings, booleans) store their actual values directly in Stack memory. Copying a variable creates an isolated independent value!
            </p>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                <span>let scoreA = 42;</span>
                <span className="text-teal-400 font-bold">Stack Value: {primitiveA}</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span>let scoreB = scoreA;</span>
                  <span className="text-emerald-400 font-bold">Stack Value: {primitiveB}</span>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
                  <span className="text-slate-400 text-[11px]">Modify scoreB:</span>
                  <button
                    onClick={() => handleUpdatePrimitive(primitiveB + 10)}
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-[11px]"
                  >
                    +10 to scoreB
                  </button>
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs font-mono text-slate-300">
              Notice: Changing <span className="text-emerald-400 font-bold">scoreB</span> does NOT affect <span className="text-teal-400 font-bold">scoreA</span>! They are independent stack entries.
            </div>
          </div>

          {/* Reference Heap Copy Box */}
          <div className="glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-mono uppercase text-amber-400 font-bold flex items-center gap-2">
                <Database className="w-4 h-4" /> Reference Allocation (Memory Heap)
              </h3>
              <span className="text-[10px] px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded font-mono">Passed BY REFERENCE</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Objects & Arrays store a memory address pointer in the Stack pointing to object data in the Heap. Copying an object copies the pointer—modifying one mutates both!
            </p>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-slate-950 rounded-xl border border-amber-500/30 flex items-center justify-between">
                <span>const studentA = &#123; name: '{refObjA.name}', score: {refObjA.score} &#125;</span>
                <span className="text-amber-400 font-bold">Heap Pointer: 0x4F1</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-amber-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span>const studentB = studentA;</span>
                  <span className="text-amber-400 font-bold">Heap Pointer: 0x4F1</span>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
                  <span className="text-slate-400 text-[11px]">Modify studentB.score:</span>
                  <button
                    onClick={() => handleUpdateRef(refObjB.score + 5)}
                    className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded text-[11px]"
                  >
                    +5 to studentB.score
                  </button>
                </div>
              </div>
            </div>

            <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/30 text-xs font-mono text-amber-200">
              Notice: Mutating <span className="font-bold">studentB</span> automatically updates <span className="font-bold">studentA</span> because both variables point to memory address 0x4F1!
            </div>
          </div>

        </div>
      )}

      {/* --- SUB-TAB 2: ARRAY METHODS --- */}
      {activeSubTab === 'arrays' && (
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-3">
            {['map', 'filter', 'reduce'].map(m => (
              <button
                key={m}
                onClick={() => setArrayMethod(m)}
                className={`p-3.5 rounded-xl border text-xs font-mono transition ${
                  arrayMethod === m
                    ? 'bg-teal-400/20 border-teal-400/50 text-teal-300 font-bold shadow-md'
                    : 'glass-panel text-slate-400 hover:text-slate-200'
                }`}
              >
                {methodDetails[m].name}
              </button>
            ))}
          </div>

          <div className="glass-panel p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-100">{methodDetails[arrayMethod].name}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{methodDetails[arrayMethod].desc}</p>

            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-teal-300">
              <pre>{methodDetails[arrayMethod].code}</pre>
            </div>

            {/* Visual Transformation Flow */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 py-4">
              
              {/* Input Box */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-center font-mono space-y-2 w-full md:w-auto">
                <span className="text-[11px] text-slate-500 block uppercase">Input Array</span>
                <div className="flex items-center justify-center gap-2">
                  {methodDetails[arrayMethod].input.map((val, i) => (
                    <span key={i} className="px-3 py-1.5 bg-slate-900 border border-slate-700 text-slate-200 text-xs font-bold rounded-lg">
                      {val}
                    </span>
                  ))}
                </div>
              </div>

              <ArrowRight className="w-6 h-6 text-teal-400 rotate-90 md:rotate-0 flex-shrink-0" />

              {/* Output Box */}
              <div className="p-4 bg-slate-950 rounded-xl border border-teal-500/40 text-center font-mono space-y-2 w-full md:w-auto">
                <span className="text-[11px] text-teal-400 block uppercase font-bold">Transformed Output</span>
                <div className="flex items-center justify-center gap-2">
                  {methodDetails[arrayMethod].output.map((val, i) => (
                    <span key={i} className="px-3 py-1.5 bg-teal-500/20 border border-teal-500/40 text-teal-300 text-xs font-bold rounded-lg">
                      {val}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* --- SUB-TAB 3: COERCION & EQUALITY --- */}
      {activeSubTab === 'coercion' && (
        <div className="glass-panel p-6 space-y-4">
          <h3 className="text-sm font-mono uppercase text-slate-400 font-semibold">Strict Equality (===) vs Loose Equality (==)</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            
            <div className="p-4 bg-slate-950 rounded-xl border border-emerald-500/40 space-y-2">
              <span className="text-emerald-400 font-bold block">Strict Equality (===)</span>
              <p className="text-slate-400 text-[11px]">Checks both value AND type without implicit conversion.</p>
              <div className="p-2 bg-slate-900 rounded text-slate-200">
                5 === '5' 👉 <span className="text-rose-400 font-bold">false</span> (number vs string)
              </div>
            </div>

            <div className="p-4 bg-slate-950 rounded-xl border border-rose-500/40 space-y-2">
              <span className="text-rose-400 font-bold block">Loose Equality (==) [Avoid]</span>
              <p className="text-slate-400 text-[11px]">Coerces types implicitly before comparison, leading to unexpected bugs.</p>
              <div className="p-2 bg-slate-900 rounded text-slate-200">
                5 == '5' 👉 <span className="text-emerald-400 font-bold">true</span> (coerced string to number)
              </div>
            </div>

          </div>
        </div>
      )}

      {/* --- SUB-TAB 4: BEGINNERS PLAYGROUND --- */}
      {activeSubTab === 'playground' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="glass-panel p-4 space-y-2">
            <h4 className="text-xs font-mono uppercase text-slate-400 font-semibold px-2 py-1">Basic JS Exercises</h4>
            {Object.keys(snippets).map(key => (
              <button
                key={key}
                onClick={() => setActiveSnippetKey(key)}
                className={`w-full text-left p-3 rounded-xl transition text-xs font-mono ${
                  activeSnippetKey === key
                    ? 'bg-gradient-to-r from-teal-400/20 to-teal-400/10 border border-teal-400/40 text-teal-300 font-bold'
                    : 'text-slate-400 hover:bg-slate-900/60'
                }`}
              >
                {snippets[key].title}
              </button>
            ))}
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="glass-panel p-5 space-y-3">
              <h4 className="text-xs font-mono uppercase text-teal-400 font-bold flex items-center justify-between">
                <span>{snippets[activeSnippetKey].title} Code</span>
                <span className="text-slate-500 text-[10px]">Basic JS Syntax</span>
              </h4>
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-teal-300 leading-relaxed overflow-x-auto">
                <pre>{snippets[activeSnippetKey].code}</pre>
              </div>
            </div>

            <div className="glass-panel p-5 space-y-3">
              <h4 className="text-xs font-mono uppercase text-emerald-400 font-bold flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" /> Output Console
              </h4>
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto whitespace-pre-line">
                {snippets[activeSnippetKey].output}
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
