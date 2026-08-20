/**
 * Module 00-A: Variables, Data Types & Operators Basics
 * 
 * Run using: node curriculum/00-js-scratch-basics/01-variables-datatypes-operators.js
 */

console.log('=== 1. Primitive Data Types & typeof ===');

const username = 'DevStudent';        // String
const totalPoints = 98.5;             // Number
const isEnrolled = true;               // Boolean
const emptyValue = null;              // Null
let pendingVariable;                  // Undefined
const bigNumber = 9007199254740991n;  // BigInt
const uniqueId = Symbol('userID');     // Symbol

console.log('username type:', typeof username);        // string
console.log('totalPoints type:', typeof totalPoints);    // number
console.log('isEnrolled type:', typeof isEnrolled);      // boolean
console.log('emptyValue type:', typeof emptyValue);      // object (JS historical quirk!)
console.log('pendingVariable type:', typeof pendingVariable); // undefined
console.log('bigNumber type:', typeof bigNumber);        // bigint
console.log('uniqueId type:', typeof uniqueId);          // symbol


console.log('\n=== 2. Primitives vs Reference Copies ===');

// Primitive Copy (Passed by Value)
let scoreA = 50;
let scoreB = scoreA;
scoreB = 100;
console.log('Primitive scoreA:', scoreA); // 50 (Unchanged)
console.log('Primitive scoreB:', scoreB); // 100

// Reference Copy (Passed by Memory Pointer)
const studentA = { name: 'Charlie', grade: 'A' };
const studentB = studentA;
studentB.grade = 'A+';
console.log('Reference studentA grade:', studentA.grade); // 'A+' (Mutated!)
console.log('Reference studentB grade:', studentB.grade); // 'A+'


console.log('\n=== 3. Strict Equality vs Loose Coercion ===');

console.log('5 == "5":', 5 == '5');   // true (Loose type coercion - Avoid!)
console.log('5 === "5":', 5 === '5'); // false (Strict equality check - Preferred!)

// Truthy & Falsy Coercion
const falsyValues = [false, 0, '', null, undefined, NaN];
console.log('Falsy values evaluated in Boolean():');
falsyValues.forEach(val => {
  console.log(`  Boolean(${String(val)}):`, Boolean(val));
});

console.log('=== Script 01 Completed ===');
