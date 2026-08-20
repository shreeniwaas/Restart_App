/**
 * Module 03: Production Async Patterns - Resilient API Retry & Abort Controller
 * 
 * Run using: node curriculum/03-async-mastery/async-patterns-demo.js
 */

// Simulated flaky third-party API that fails 2 times before succeeding
let attemptCounter = 0;
async function mockFlakyDatabaseQuery() {
  attemptCounter++;
  if (attemptCounter < 3) {
    throw new Error(`Connection timeout on DB node ${attemptCounter}`);
  }
  return { status: 200, data: 'Production DB query successful!' };
}

// Production Exponential Backoff Retry Pattern
async function retryWithBackoff(fn, retries = 4, initialDelayMs = 200) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt === retries) {
        console.error(`❌ Exhausted all ${retries} attempts. Throwing error.`);
        throw err;
      }
      const jitter = Math.floor(Math.random() * 50);
      const backoffMs = initialDelayMs * Math.pow(2, attempt - 1) + jitter;
      console.warn(`⚠️ [Attempt ${attempt}/${retries} Failed: "${err.message}"] Retrying in ${backoffMs}ms...`);
      await new Promise(res => setTimeout(res, backoffMs));
    }
  }
}

async function main() {
  console.log('🚀 Demonstrating Production Resilient Retry Mechanism...\n');
  try {
    const result = await retryWithBackoff(mockFlakyDatabaseQuery);
    console.log('\n🎉 Final Result:', result);
  } catch (err) {
    console.error('Fatal Failure:', err.message);
  }
}

main();
