# Module 00: JavaScript Core Engine & Language Foundations

Before diving into Node.js runtime APIs and Express architecture, mastering core JavaScript engine concepts—how execution contexts are created, how scopes and closures hold references in memory, how prototypal delegation resolves properties, and how memory is managed—is essential for writing high-performance, memory-safe production software.

---

## 🔬 Execution Contexts, Scope Chains & Closures

### 1. Execution Context Mechanics
Whenever JavaScript code executes, it runs inside an **Execution Context**. Execution occurs in two distinct phases:

1. **Creation Phase (Memory Allocation)**:
   - Sets up the Global / Function Object.
   - Sets up the `outer` environment reference (Lexical Scope).
   - Allocates memory for variables and functions.
   - `var` declarations are initialized as `undefined` (**Hoisting**).
   - `let` and `const` declarations are placed in the **Temporal Dead Zone (TDZ)** until execution reaches their declaration line.
   - Function declarations are fully hoisted and stored in memory.

2. **Execution Phase**:
   - Executes code line-by-line, assigning values and invoking functions on the V8 Call Stack.

```
+-------------------------------------------------------+
|                 Global Execution Context               |
|  - Memory: [x: uninitialized (TDZ), fn: <func>]      |
|  - Scope: Global                                      |
+-------------------------------------------------------+
                           |
            Fn Call fn()   v
+-------------------------------------------------------+
|               Function Execution Context              |
|  - Memory: [a: 10, innerFn: <func>]                   |
|  - Scope: Lexical Outer -> Global Scope               |
+-------------------------------------------------------+
```

### 2. Closures & Memory Trap
A **Closure** is a function bundled together with references to its lexical environment. Even after the outer function finishes execution and leaves the call stack, inner functions retain access to outer variables.

> ⚠️ **PRODUCTION WARNING (Memory Leaks)**: Retaining unnecessary references in long-lived closures (e.g., event handlers or global callbacks) prevents V8's Garbage Collector from freeing the enclosed scope. Use `WeakRef` or explicit nullification when binding large objects.

---

## 🧬 Object-Oriented JS, Prototypes & `this` Binding Rules

### 1. The Prototypal Chain
JavaScript does not have traditional class-based inheritance; it uses **Prototypal Delegation**. Every object has an internal `[[Prototype]]` link (accessible via `Object.getPrototypeOf(obj)` or `__proto__`). When accessing a property:
1. JS checks the instance itself.
2. If not found, it traverses up the `[[Prototype]]` chain until reaching `Object.prototype`.
3. If still not found, it returns `undefined`.

```
[ dogInstance ] --__proto__--> [ Dog.prototype ] --__proto__--> [ Object.prototype ] --> null
```

### 2. The 4 Rules of `this` Binding

| Rule | Trigger | Behavior |
| :--- | :--- | :--- |
| **Implicit Binding** | `obj.method()` | `this` refers to `obj`. |
| **Explicit Binding** | `fn.call(ctx)`, `fn.apply(ctx)`, `fn.bind(ctx)` | `this` is explicitly set to `ctx`. |
| **New Binding** | `new ClassName()` | `this` refers to the newly created instance. |
| **Lexical `this`** | Arrow Functions `() => {}` | `this` is inherited lexically from the surrounding scope. |

---

## 🚀 ES6+ / ESNext Production Features

- **Generators & Iterators (`function*`, `yield`)**: Pause execution and pull values lazily. Ideal for handling large data streams, pagination, and state machines without consuming massive heap memory.
- **WeakMap & WeakSet**: Holds *weak* references to object keys. When an object key has no other references, V8 automatically garbage collects it—preventing memory leaks in metadata caching.
- **Optional Chaining (`?.`) & Nullish Coalescing (`??`)**: Avoid `TypeError: Cannot read properties of undefined` safely without nested `if` checks.
- **Symbols**: Provide guaranteed unique, non-enumerable object property keys (e.g., `Symbol.iterator`, `Symbol.dispose`).

---

## 🧹 Memory Management & V8 Garbage Collection

V8 uses a **Generational Garbage Collector**:
1. **Young Generation (Scavenge)**: Short-lived objects (e.g., temporary variables in request handlers). Fast Cheney copy algorithm split into *From-Space* and *To-Space*.
2. **Old Generation (Mark-Sweep-Compact)**: Promoted objects that survived multiple GC ticks. Uses Mark-Sweep to free unused heap chunks and Mark-Compact to defragment memory.

### Preventing JS Memory Leaks
- Avoid unintended global variables (`accidentalGlobals`).
- Clean up `setInterval` or `EventEmitter` listeners when components / handlers unmount.
- Detach DOM/closure references to large data arrays when processing is finished.

---

## 🧪 Runnable Curriculum Exercises

Run each module demonstration script using Node.js:

```bash
# 1. Scope, Execution Context, TDZ & Closures
node curriculum/00-js-core-mastery/closures-context-demo.js

# 2. Prototypes, Prototypal Chain & `this` Binding Rules
node curriculum/00-js-core-mastery/prototypes-classes-demo.js

# 3. ES6+ Generators, Symbols, WeakMap & ESNext Features
node curriculum/00-js-core-mastery/es6-esnext-mastery-demo.js

# 4. Functional Composition, Currying & V8 GC / Memory Management
node curriculum/00-js-core-mastery/functional-memory-demo.js
```
