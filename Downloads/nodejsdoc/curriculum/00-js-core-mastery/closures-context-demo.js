/**
 * Module 00: Execution Context, Hoisting, Temporal Dead Zone (TDZ), & Closures
 * 
 * Run using: node curriculum/00-js-core-mastery/closures-context-demo.js
 */

console.log('=== 1. Execution Context & Hoisting Mechanics ===');

// Function declaration is fully hoisted
console.log('Hoisted Function Call:', formatUser('Alice')); // Works!

function formatUser(name) {
  return `User: ${name.toUpperCase()}`;
}

// var is hoisted as undefined
console.log('var before declaration:', legacyVar); // undefined
var legacyVar = 'I am var';
console.log('var after declaration:', legacyVar);

// let / const exist in TDZ before declaration line
try {
  // @ts-ignore
  console.log(modernLet);
} catch (err) {
  console.log('TDZ Error caught for let:', err.message); // ReferenceError: Cannot access 'modernLet' before initialization
}
let modernLet = 'I am let';


console.log('\n=== 2. Lexical Scope & Closure Encapsulation ===');

/**
 * Creates a counter factory maintaining private state via Closure.
 * The inner object methods hold a reference to `count` long after `createCounter` returns.
 */
function createCounter(initialValue = 0) {
  let count = initialValue; // Private variable encapsulated in closure

  return {
    increment() {
      count += 1;
      return count;
    },
    decrement() {
      count -= 1;
      return count;
    },
    getValue() {
      return count;
    }
  };
}

const counterA = createCounter(10);
const counterB = createCounter(100);

console.log('Counter A Increment:', counterA.increment()); // 11
console.log('Counter A Increment:', counterA.increment()); // 12
console.log('Counter B Decrement:', counterB.decrement()); // 99
console.log('Counter A Value:', counterA.getValue());     // 12 (Isolated closure scope!)


console.log('\n=== 3. Closure Memory Trap Prevention ===');

/**
 * Demonstrates how leaking large data structures in closures can retain memory.
 */
function leakyDataProcessor() {
  const massiveBuffer = Buffer.alloc(10 * 1024 * 1024, 'X'); // 10MB allocation

  // Leaky: returns a closure that holds `massiveBuffer` even if it only needs one byte
  return function getFirstByte() {
    return massiveBuffer[0];
  };
}

/**
 * Refactored Memory-Safe Version: Extract only necessary values or clear reference.
 */
function safeDataProcessor() {
  const massiveBuffer = Buffer.alloc(10 * 1024 * 1024, 'X');
  const firstByte = massiveBuffer[0]; // Copy essential data primitive

  // massiveBuffer can now be garbage collected!
  return function getFirstByte() {
    return firstByte;
  };
}

const leakyFn = leakyDataProcessor();
const safeFn = safeDataProcessor();

console.log('Leaky Closure byte:', leakyFn());
console.log('Safe Closure byte:', safeFn());
console.log('=== Closure Demo Completed Cleanly ===');
