# Module 00-A: JavaScript Absolute Basics (Zero to Hero)

Welcome to JavaScript! JavaScript (JS) is a high-level, interpreted (JIT-compiled), single-threaded, dynamically typed programming language that powers both front-end browsers and back-end Node.js servers.

---

## 1. Variables & Data Types

### Variables (`let`, `const`, `var`)
- `const`: Constant variable (cannot be reassigned). Use by default.
- `let`: Block-scoped variable (can be reassigned).
- `var`: Function-scoped variable (legacy, avoid in modern JS).

```javascript
const appName = 'NodeMasterclass'; // String
let userScore = 100;               // Number
userScore = 105;                   // Allowed
```

### Primitive Data Types vs Reference Types

#### Primitives (Stored directly in Stack memory)
- `String`: `'Hello'`, `"World"`, `` `Template Literal` ``
- `Number`: `42`, `3.14`, `NaN`, `Infinity`
- `Boolean`: `true`, `false`
- `Null`: Intentionally empty (`null`)
- `Undefined`: Variable declared but not assigned (`undefined`)
- `BigInt`: Large integers (`9007199254740991n`)
- `Symbol`: Unique identifier (`Symbol('id')`)

#### Reference Types (Objects stored in Memory Heap, reference stored in Stack)
- `Object`: `{ name: 'Alice', age: 30 }`
- `Array`: `[1, 2, 3, 4]`
- `Function`: `function() {}`

```javascript
// Primitives are copied BY VALUE
let x = 10;
let y = x;
y = 20;
console.log(x); // 10 (Unchanged)

// Objects are copied BY REFERENCE
let obj1 = { name: 'Alice' };
let obj2 = obj1;
obj2.name = 'Bob';
console.log(obj1.name); // 'Bob' (Mutated!)
```

---

## 2. Operators & Control Flow

### Logical & Equality Operators
- Strict Equality `===` (Checks value AND type - Always use!)
- Loose Equality `==` (Performs type coercion - Avoid!)
- Logical AND `&&`, Logical OR `||`, Logical NOT `!`

### Control Flow (`if / else`, `switch`)
```javascript
const status = 'ACTIVE';

if (status === 'ACTIVE') {
  console.log('User account active');
} else if (status === 'PENDING') {
  console.log('Verification required');
} else {
  console.log('Account suspended');
}
```

### Loops & Iteration
```javascript
const fruits = ['Apple', 'Banana', 'Cherry'];

// 1. Standard for loop
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// 2. for...of loop (Best for Arrays)
for (const fruit of fruits) {
  console.log(fruit);
}

// 3. for...in loop (Best for Object Keys)
const user = { name: 'Dev', role: 'Admin' };
for (const key in user) {
  console.log(`${key}: ${user[key]}`);
}
```

---

## 3. Functions & Arrow Functions

```javascript
// Function Declaration (Hoisted)
function add(a, b = 0) {
  return a + b;
}

// Function Expression
const multiply = function(a, b) {
  return a * b;
};

// Arrow Function (Implicit return for one-liners)
const square = (x) => x * x;
```

---

## 4. Higher-Order Array Methods

Array transformation methods are fundamental in modern JS and Node.js development:

```javascript
const numbers = [1, 2, 3, 4, 5];

// 1. map(): Transform elements into a new array
const doubled = numbers.map(num => num * 2); // [2, 4, 6, 8, 10]

// 2. filter(): Keep elements matching condition
const evens = numbers.filter(num => num % 2 === 0); // [2, 4]

// 3. reduce(): Accumulate array into a single value
const totalSum = numbers.reduce((accumulator, current) => accumulator + current, 0); // 15

// 4. find(): Return first matching element
const firstEven = numbers.find(num => num % 2 === 0); // 2

// 5. some() & every(): Boolean checks
const hasNegative = numbers.some(num => num < 0); // false
const allPositive = numbers.every(num => num > 0); // true
```

---

## 5. Objects, Destructuring & Error Handling

### Destructuring & Spread Operator
```javascript
const config = { host: 'localhost', port: 8080, debug: true };

// Object Destructuring
const { host, port } = config;

// Array Destructuring
const [firstItem, secondItem] = ['Express', 'Node', 'React'];

// Spread Operator (...)
const updatedConfig = { ...config, debug: false, timeout: 5000 };
```

### Basic Error Handling (`try...catch...finally`)
```javascript
try {
  const data = JSON.parse('{ invalid json }');
} catch (error) {
  console.error('JSON parsing failed:', error.message);
} finally {
  console.log('Cleanup step executed.');
}
```

---

## 🧪 Runnable Basic Exercises

Run these beginner scripts using Node.js:

```bash
# 1. Variables, Data Types & Operators
node curriculum/00-js-scratch-basics/01-variables-datatypes-operators.js

# 2. Control Flow, Conditionals & Loops
node curriculum/00-js-scratch-basics/02-control-flow-loops.js

# 3. Functions & Essential Array Methods
node curriculum/00-js-scratch-basics/03-functions-and-arrays-mastery.js

# 4. Objects, Destructuring & Error Handling
node curriculum/00-js-scratch-basics/04-objects-strings-errorhandling.js
```
