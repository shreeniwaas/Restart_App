/**
 * Module 00-A: Control Flow, Conditionals & Loops
 * 
 * Run using: node curriculum/00-js-scratch-basics/02-control-flow-loops.js
 */

console.log('=== 1. Conditionals: if / else & Ternary Operator ===');

const userRole = 'EDITOR';
const isLoggedIn = true;

// If / Else structure
if (isLoggedIn && userRole === 'ADMIN') {
  console.log('Access: Full System Control');
} else if (isLoggedIn && userRole === 'EDITOR') {
  console.log('Access: Content Editing Only');
} else {
  console.log('Access: Read Only');
}

// Ternary Operator (condition ? exprIfTrue : exprIfFalse)
const accessMessage = isLoggedIn ? 'User Authenticated' : 'Please Sign In';
console.log('Ternary result:', accessMessage);


console.log('\n=== 2. Switch Statement ===');

const HTTP_STATUS = 404;

switch (HTTP_STATUS) {
  case 200:
    console.log('200 OK - Request succeeded');
    break;
  case 201:
    console.log('201 Created - Resource generated');
    break;
  case 404:
    console.log('404 Not Found - Resource missing');
    break;
  case 500:
    console.log('500 Internal Error - Server exception');
    break;
  default:
    console.log('Unknown Status Code');
}


console.log('\n=== 3. Loops: for, while, for...of, for...in ===');

const modules = ['Basics', 'Async', 'Express', 'Security'];

// for...of loop (Array values iteration)
console.log('for...of Array values:');
for (const mod of modules) {
  console.log('  -', mod);
}

// for...in loop (Object keys iteration)
const packageInfo = { name: 'ExpressAPI', version: '1.0.0', port: 3000 };
console.log('for...in Object keys/values:');
for (const key in packageInfo) {
  console.log(`  - ${key}: ${packageInfo[key]}`);
}

// while loop with counter
let count = 3;
console.log('while countdown:');
while (count > 0) {
  console.log(`  Countdown: ${count}`);
  count--;
}

console.log('=== Script 02 Completed ===');
