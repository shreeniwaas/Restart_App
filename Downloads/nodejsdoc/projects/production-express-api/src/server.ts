import { createApp } from './app.js';

const PORT = process.env.PORT || 3000;
const app = createApp();

const server = app.listen(PORT, () => {
  console.log(`\n🚀 Enterprise Express Production API running on http://localhost:${PORT}`);
  console.log(`🟢 Liveness Health check: http://localhost:${PORT}/health/live`);
  console.log(`🟢 Readiness Health check: http://localhost:${PORT}/health/ready`);
  console.log(`👥 User Management API: http://localhost:${PORT}/api/v1/users\n`);
});

// Production Graceful Shutdown Handlers
function shutdown(signal: string) {
  console.log(`\n⚠️ Received ${signal}. Draining HTTP requests...`);
  server.close(() => {
    console.log('✅ Express Server terminated gracefully.');
    process.exit(0);
  });

  setTimeout(() => {
    console.error('❌ Force exiting process due to timeout!');
    process.exit(1);
  }, 10000);
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
