/**
 * Module 00: Functional Programming Composition & Memory Management in V8
 * 
 * Run using: node curriculum/00-js-core-mastery/functional-memory-demo.js
 */

console.log('=== 1. Functional Programming: Composition & Currying ===');

// Pure functions
const trim = (str) => str.trim();
const toLower = (str) => str.toLowerCase();
const wrapTag = (tag) => (content) => `<${tag}>${content}</${tag}>`;

// Right-to-Left Functional Composition (compose)
const compose = (...fns) => (initialValue) => 
  fns.reduceRight((acc, fn) => fn(acc), initialValue);

// Left-to-Right Pipeline Composition (pipe)
const pipe = (...fns) => (initialValue) => 
  fns.reduce((acc, fn) => fn(acc), initialValue);

const formatHeader = pipe(
  trim,
  toLower,
  wrapTag('h1')
);

console.log('Piped Result:', formatHeader('   PRODUCTION NODEJS MASTERCLASS   '));
// Expected output: <h1>production nodejs masterclass</h1>

// Currying Example
const multiply = (a) => (b) => a * b;
const double = multiply(2);
const triple = multiply(3);

console.log('Curried Double 5:', double(5)); // 10
console.log('Curried Triple 5:', triple(5)); // 15


console.log('\n=== 2. V8 Garbage Collector & Memory Heap Concepts ===');

/**
 * Demonstrates WeakRef (ES2021) for caching large objects without preventing GC.
 */
class WeakCache {
  #cache = new Map();

  set(key, obj) {
    this.#cache.set(key, new WeakRef(obj));
  }

  get(key) {
    const ref = this.#cache.get(key);
    if (!ref) return null;
    const derefObj = ref.deref();
    if (!derefObj) {
      console.log(`[WeakCache GC Eviction]: Object for key '${key}' was garbage collected.`);
      this.#cache.delete(key);
      return null;
    }
    return derefObj;
  }
}

const cache = new WeakCache();
let largeDataObject = { payload: Buffer.alloc(1024 * 1024, 'Y') }; // 1MB payload

cache.set('report-data', largeDataObject);
console.log('Retrieved payload before dereference:', cache.get('report-data')?.payload.length, 'bytes');

// Remove primary reference
largeDataObject = null;

console.log('=== Functional & Memory Demo Completed ===');
