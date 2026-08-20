/**
 * Module 08: Worker Threads CPU Offloading Demonstration
 * 
 * Run using: node curriculum/08-scaling-performance/worker-thread-pool-demo.js
 */

const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

if (isMainThread) {
  console.log('🚀 [Main Thread] Main Event Loop is free and responsive!');
  
  // Non-blocking timer running concurrently while worker calculates
  const heartbeat = setInterval(() => {
    console.log('  💓 [Main Thread Heartbeat] Event loop ticking standard 100ms cycle...');
  }, 100);

  // Spawn Worker Thread for heavy CPU task
  const worker = new Worker(__filename, {
    workerData: { iterations: 200000000 } // 200 Million loop iterations
  });

  worker.on('message', (message) => {
    console.log(`\n🎉 [Worker Message Received]: ${message.result}`);
    clearInterval(heartbeat);
  });

  worker.on('error', (err) => console.error('Worker error:', err));
} else {
  // --- WORKER THREAD CODE ---
  const { iterations } = workerData;
  let sum = 0;
  for (let i = 0; i < iterations; i++) {
    sum += i;
  }
  parentPort.postMessage({ result: `Finished heavy sum of ${iterations} numbers: ${sum}` });
}
