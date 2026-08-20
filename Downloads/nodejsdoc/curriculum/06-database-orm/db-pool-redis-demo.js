/**
 * Module 06: Redis Cache-Aside Pattern & Database Connection Pool Simulation
 * 
 * Run using: node curriculum/06-database-orm/db-pool-redis-demo.js
 */

// Simulated In-Memory Redis Store
const redisCacheStore = new Map();

// Simulated Slow SQL Database Query (Takes 300ms)
async function fetchUserFromPostgres(userId) {
  console.log(`  🔍 [SQL Database Query] Executing SELECT * FROM users WHERE id = ${userId}...`);
  await new Promise(resolve => setTimeout(resolve, 300));
  return { id: userId, username: `user_${userId}`, email: `user${userId}@enterprise.com` };
}

// Production Cache-Aside Helper Function
async function getCachedUser(userId) {
  const cacheKey = `user:${userId}`;
  
  // 1. Check Redis Cache
  if (redisCacheStore.has(cacheKey)) {
    console.log(`  ⚡ [Redis Cache HIT] Key found: "${cacheKey}"`);
    return { data: redisCacheStore.get(cacheKey), source: 'REDIS_CACHE' };
  }

  // 2. Cache Miss -> Fetch from DB
  console.log(`  ⚠️ [Redis Cache MISS] Key: "${cacheKey}". Querying DB...`);
  const userData = await fetchUserFromPostgres(userId);

  // 3. Store in Redis with TTL (Simulated TTL = 60s)
  redisCacheStore.set(cacheKey, userData);
  console.log(`  💾 [Redis Set Key] "${cacheKey}" stored with 60s TTL`);

  return { data: userData, source: 'POSTGRES_DB' };
}

async function run() {
  console.log('🚀 Demonstrating Cache-Aside Pattern Benchmark...\n');

  console.log('--- Request 1 (Initial Fetch - Cold Cache) ---');
  const start1 = Date.now();
  const res1 = await getCachedUser(42);
  console.log(`⏱️ Duration: ${Date.now() - start1}ms | Source: ${res1.source}\n`);

  console.log('--- Request 2 (Immediate Subsequent Fetch - Hot Cache) ---');
  const start2 = Date.now();
  const res2 = await getCachedUser(42);
  console.log(`⏱️ Duration: ${Date.now() - start2}ms | Source: ${res2.source}\n`);
  
  console.log('✅ Cache-Aside benchmark completed!');
}

run();
