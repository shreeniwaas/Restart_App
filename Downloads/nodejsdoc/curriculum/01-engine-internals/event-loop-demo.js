/**
 * Module 01: Event Loop Phase Execution Order Demonstration
 * 
 * Run this file using: node curriculum/01-engine-internals/event-loop-demo.js
 * Observe the exact execution sequence between main stack, microtasks, timers, and setImmediate!
 */

console.log('1. [Main Thread] Script Execution Starts');

// Macro-task: Timers Phase
setTimeout(() => {
  console.log('7. [Timers Phase] setTimeout 0ms callback fired');
}, 0);

// Macro-task: Check Phase
setImmediate(() => {
  console.log('8. [Check Phase] setImmediate callback fired');
});

// Micro-task: Promise Queue
Promise.resolve().then(() => {
  console.log('4. [Microtask Queue] Promise.then callback 1');
}).then(() => {
  console.log('5. [Microtask Queue] Promise.then callback 2');
});

// Micro-task: nextTick Queue (Higher priority than Promise)
process.nextTick(() => {
  console.log('3. [Microtask Queue] process.nextTick callback');
});

console.log('2. [Main Thread] Script Execution Ends (Callstack empty)');

/*
 * EXPECTED OUTPUT SEQUENCE:
 * 1. [Main Thread] Script Execution Starts
 * 2. [Main Thread] Script Execution Ends (Callstack empty)
 * 3. [Microtask Queue] process.nextTick callback
 * 4. [Microtask Queue] Promise.then callback 1
 * 5. [Microtask Queue] Promise.then callback 2
 * 6. (Event Loop enters phases...)
 * 7. [Timers Phase] setTimeout 0ms callback fired
 * 8. [Check Phase] setImmediate callback fired
 */
