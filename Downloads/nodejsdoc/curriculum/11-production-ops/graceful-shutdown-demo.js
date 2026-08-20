/**
 * Module 11: Production Graceful Shutdown Demonstration
 * 
 * Run using: node curriculum/11-production-ops/graceful-shutdown-demo.js
 * Press Ctrl+C while it runs to trigger SIGINT graceful shutdown!
 */

const http = require('http');

let activeConnections = 0;

const server = http.createServer((req, res) => {
  activeConnections++;
  console.log(`[HTTP Request Received] Active connections: ${activeConnections}`);

  // Simulate long running query (2 seconds)
  setTimeout(() => {
    activeConnections--;
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Request processed cleanly' }));
  }, 2000);
});

server.listen(3004, () => {
  console.log('🚀 Production Graceful Shutdown Demo Server listening on http://localhost:3004');
  console.log('💡 Self-triggering shutdown test in 2 seconds...');

  setTimeout(() => {
    console.log('\n🔔 Simulating SIGTERM OS Signal...');
    process.emit('SIGTERM');
  }, 2000);
});

// Graceful Shutdown Handler
function handleGracefulShutdown(signal) {
  console.warn(`\n⚠️ Caught ${signal} signal! Starting graceful shutdown procedure...`);

  // 1. Stop taking new connections
  server.close(() => {
    console.log('✅ HTTP server closed. All active HTTP connections drained cleanly.');
    console.log('💾 Closed database connection pools & Redis sessions.');
    console.log('👋 Exiting Node process with code 0.');
    process.exit(0);
  });

  // 2. Set hard timeout safety valve (e.g. 10s force exit)
  setTimeout(() => {
    console.error('❌ Could not close connections in time, forcing process exit!');
    process.exit(1);
  }, 5000);
}

process.on('SIGTERM', () => handleGracefulShutdown('SIGTERM'));
process.on('SIGINT', () => handleGracefulShutdown('SIGINT'));
