/**
 * Module 02: Stream Pipeline & Backpressure Handling
 * 
 * Run using: node curriculum/02-core-modules/stream-pipeline-demo.js
 * Demonstrates stream transform and safe memory processing using stream.pipeline.
 */

const { Readable, Transform, pipeline } = require('stream');
const { promisify } = require('util');
const pipelineAsync = promisify(pipeline);

// 1. Create a dummy Readable Stream emitting chunks of numbers
function createNumberStream(limit = 10) {
  let current = 1;
  return new Readable({
    objectMode: true,
    read() {
      if (current <= limit) {
        this.push({ id: current, text: `Data chunk #${current}` });
        current++;
      } else {
        this.push(null); // End of stream
      }
    }
  });
}

// 2. Create a Transform Stream that turns JS objects into uppercase JSON strings
const jsonUpperTransformer = new Transform({
  objectMode: true,
  transform(chunk, encoding, callback) {
    const formatted = JSON.stringify({
      ...chunk,
      transformedAt: new Date().toISOString(),
      text: chunk.text.toUpperCase()
    }) + '\n';
    
    // Pass transformed data to next stage
    callback(null, formatted);
  }
});

// 3. Main runner using pipelineAsync for error handling and backpressure management
async function run() {
  console.log('🚀 Starting Stream Pipeline Process...\n');

  try {
    await pipelineAsync(
      createNumberStream(5),
      jsonUpperTransformer,
      process.stdout // Pipe directly to standard output safely
    );
    console.log('\n✅ Stream Pipeline completed successfully with 0 memory overflow!');
  } catch (err) {
    console.error('❌ Stream Pipeline failed:', err);
  }
}

run();
