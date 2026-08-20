/**
 * Module 00: Prototypes, Prototypal Chain & `this` Binding Rules
 * 
 * Run using: node curriculum/00-js-core-mastery/prototypes-classes-demo.js
 */

console.log('=== 1. Prototypal Inheritance & Chain Delegation ===');

// Base Prototype Object
const animalPrototype = {
  makeSound() {
    return `${this.name} makes a sound: ${this.sound}`;
  },
  describe() {
    return `Species: ${this.species}`;
  }
};

// Create Dog object inheriting from animalPrototype
const dog = Object.create(animalPrototype);
dog.name = 'Rex';
dog.sound = 'Woof!';
dog.species = 'Canine';

console.log('Dog Sound:', dog.makeSound()); // Delegated to animalPrototype!
console.log('Is animalPrototype in dog chain?:', animalPrototype.isPrototypeOf(dog)); // true
console.log('Has own property name?:', dog.hasOwnProperty('name')); // true
console.log('Has own property makeSound?:', dog.hasOwnProperty('makeSound')); // false (inherited!)


console.log('\n=== 2. The 4 Rules of `this` Execution Context ===');

const user = {
  username: 'Developer123',
  greet(greeting, punctuation) {
    return `${greeting}, ${this.username}${punctuation}`;
  }
};

// 1. Implicit Binding
console.log('1. Implicit Binding:', user.greet('Hello', '!'));

// 2. Explicit Binding (call, apply, bind)
const externalUser = { username: 'ArchitectJS' };
console.log('2a. Explicit call():', user.greet.call(externalUser, 'Welcome', '🚀'));
console.log('2b. Explicit apply():', user.greet.apply(externalUser, ['Hi', '***']));

const boundGreet = user.greet.bind(externalUser, 'Good morning');
console.log('2c. Explicit bind():', boundGreet('!!!'));

// 3. Arrow Function Lexical `this`
const timerModule = {
  name: 'AsyncTimer',
  startTimer() {
    // Arrow function captures `this` lexically from startTimer() scope
    setTimeout(() => {
      console.log('3. Arrow Lexical this inside setTimeout:', `[${this.name}] Tick completed`);
    }, 100);
  }
};
timerModule.startTimer();


console.log('\n=== 3. Modern ES6+ Class Syntax & Encapsulated Private Fields (#) ===');

class BankAccount {
  // Private fields (ES2022 proposal standard) - Cannot be accessed outside class instance
  #balance = 0;
  #accountHolder;

  constructor(accountHolder, initialDeposit) {
    this.#accountHolder = accountHolder;
    this.#balance = initialDeposit;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error('Deposit amount must be positive');
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount) {
    if (amount > this.#balance) throw new Error('Insufficient funds');
    this.#balance -= amount;
    return this.#balance;
  }

  getBalance() {
    return `[${this.#accountHolder}] Secure Balance: $${this.#balance}`;
  }

  // Static Utility Method
  static calculateInterest(amount, rate = 0.05) {
    return amount * rate;
  }
}

const account = new BankAccount('Satoshi', 5000);
account.deposit(2500);
account.withdraw(1000);
console.log(account.getBalance());

// Verify #balance is truly private
console.log('Direct private property access (#balance):', account['#balance']); // undefined
console.log('Static Interest Calc:', BankAccount.calculateInterest(10000));
