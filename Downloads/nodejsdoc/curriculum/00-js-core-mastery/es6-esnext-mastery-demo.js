/**
 * Module 00: Modern ES6+ & ESNext Language Features
 * 
 * Run using: node curriculum/00-js-core-mastery/es6-esnext-mastery-demo.js
 */

console.log('=== 1. Generators & Iterators (`function*`, `yield`) ===');

/**
 * Generator function providing infinite lazy unique ID generation
 */
function* idGenerator(prefix = 'ID') {
  let count = 1;
  while (true) {
    yield `${prefix}_${String(count++).padStart(4, '0')}`;
  }
}

const gen = idGenerator('USER');
console.log('Gen 1:', gen.next().value); // USER_0001
console.log('Gen 2:', gen.next().value); // USER_0002
console.log('Gen 3:', gen.next().value); // USER_0003

/**
 * Custom Iterable Object with [Symbol.iterator]
 */
const rangeIterable = {
  start: 1,
  end: 3,
  *[Symbol.iterator]() {
    for (let i = this.start; i <= this.end; i++) {
      yield `Item ${i}`;
    }
  }
};

console.log('Custom Iterator output:');
for (const item of rangeIterable) {
  console.log('  -', item);
}


console.log('\n=== 2. WeakMap & WeakSet Garbage-Collected Collections ===');

let activeUser = { id: 42, name: 'Grace' };
const userSessionMetadata = new WeakMap();

// Associate session metadata with user object key
userSessionMetadata.set(activeUser, { ip: '192.168.1.1', loginTime: Date.now() });

console.log('WeakMap metadata lookup:', userSessionMetadata.get(activeUser));

// When activeUser is dereferenced, V8 automatically removes its entry from WeakMap!
activeUser = null; 
// Memory will be reclaimed by V8 Garbage Collector on next tick.


console.log('\n=== 3. Modern Operators: Optional Chaining & Nullish Coalescing ===');

const apiResponse = {
  status: 200,
  data: {
    user: {
      profile: {
        bio: 'Senior Backend Engineer'
      },
      settings: {
        theme: null,
        notificationsEnabled: false
      }
    }
  }
};

// Optional Chaining (?.) prevents TypeError
const userAvatar = apiResponse?.data?.user?.profile?.avatar ?? 'default-avatar.png';
console.log('Avatar (with fallback):', userAvatar);

// Nullish Coalescing (??) vs Logical OR (||)
// || treats false and 0 as falsy! ?? only checks null or undefined
const theme = apiResponse.data.user.settings.theme ?? 'dark-mode';
const notifications = apiResponse.data.user.settings.notificationsEnabled ?? true;
const notificationsOr = apiResponse.data.user.settings.notificationsEnabled || true; // BUG ALERT: returns true instead of false!

console.log('Theme (??):', theme);
console.log('Notifications (??):', notifications); // false (correct!)
console.log('Notifications (||):', notificationsOr); // true (bug!)


console.log('\n=== 4. Modern Async Generators & Top-Level Await Patterns ===');

async function* fetchPaginatedRecords() {
  const pages = [
    [{ id: 1, name: 'Item A' }, { id: 2, name: 'Item B' }],
    [{ id: 3, name: 'Item C' }],
  ];

  for (const page of pages) {
    // Simulate API network delay
    await new Promise(r => setTimeout(r, 100));
    yield page;
  }
}

(async () => {
  console.log('Streaming paginated records:');
  for await (const pageChunk of fetchPaginatedRecords()) {
    console.log('  Fetched chunk count:', pageChunk.length, pageChunk);
  }
  console.log('=== ES6/ESNext Demo Completed ===');
})();
