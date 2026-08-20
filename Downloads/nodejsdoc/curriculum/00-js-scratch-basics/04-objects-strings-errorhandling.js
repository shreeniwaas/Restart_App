/**
 * Module 00-A: Objects, Destructuring & Error Handling
 * 
 * Run using: node curriculum/00-js-scratch-basics/04-objects-strings-errorhandling.js
 */

console.log('=== 1. Object Manipulation & Destructuring ===');

const serverSettings = {
  host: '127.0.0.1',
  port: 8080,
  db: {
    name: 'prod_database',
    poolSize: 20
  },
  routes: ['/api/v1/auth', '/api/v1/users']
};

// Object Destructuring with default values
const { host, port, protocol = 'https' } = serverSettings;
console.log(`Server URL: ${protocol}://${host}:${port}`);

// Nested Destructuring
const { db: { name: dbName, poolSize } } = serverSettings;
console.log(`Connected DB: ${dbName} (Pool: ${poolSize})`);

// Array Destructuring
const [authRoute, usersRoute] = serverSettings.routes;
console.log('Primary route:', authRoute);


console.log('\n=== 2. Template Literals & String Methods ===');

const username = '  alex_developer  ';
const cleanUsername = username.trim().toLowerCase();
console.log('Trimmed username:', cleanUsername);
console.log('Starts with alex?:', cleanUsername.startsWith('alex'));
console.log('Includes dev?:', cleanUsername.includes('dev'));

// Multi-line template literal
const emailBody = `
Dear ${cleanUsername},
Welcome to the Masterclass!
Your server port is set to ${port}.
`;
console.log('Email preview:\n' + emailBody.trim());


console.log('\n=== 3. Error Handling (try...catch...finally) ===');

function parseJSONSafely(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    console.log('JSON parsed successfully:', parsed);
    return parsed;
  } catch (error) {
    console.error('⚠️ Handled JSON Error:', error.message);
    return null;
  } finally {
    console.log('📌 Cleanup: JSON parsing attempt complete.');
  }
}

console.log('--- Test 1: Valid JSON ---');
parseJSONSafely('{"status": "ok", "code": 200}');

console.log('\n--- Test 2: Invalid JSON ---');
parseJSONSafely('{ invalid json string }');

console.log('\n=== Script 04 Completed ===');
