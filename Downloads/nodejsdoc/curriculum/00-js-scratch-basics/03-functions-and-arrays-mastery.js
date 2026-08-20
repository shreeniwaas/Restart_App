/**
 * Module 00-A: Functions & High-Order Array Methods Mastery
 * 
 * Run using: node curriculum/00-js-scratch-basics/03-functions-and-arrays-mastery.js
 */

console.log('=== 1. Function Syntax & Arrow Functions ===');

// Default parameters
function calculateTotal(price, taxRate = 0.10, discount = 0) {
  return (price * (1 + taxRate)) - discount;
}

console.log('Calculate total ($100, 10% tax):', calculateTotal(100)); // 110
console.log('Calculate total with discount:', calculateTotal(100, 0.10, 15)); // 95

// Arrow function short form
const formatCurrency = (amount) => `$${amount.toFixed(2)}`;
console.log('Formatted currency:', formatCurrency(95.4));


console.log('\n=== 2. High-Order Array Methods (map, filter, reduce) ===');

const products = [
  { id: 1, name: 'Laptop', price: 1200, category: 'Tech', rating: 4.8 },
  { id: 2, name: 'Mouse', price: 25, category: 'Tech', rating: 4.2 },
  { id: 3, name: 'Desk Chair', price: 250, category: 'Furniture', rating: 4.5 },
  { id: 4, name: 'Keyboard', price: 100, category: 'Tech', rating: 4.6 }
];

// 1. filter(): Get all Tech category products
const techProducts = products.filter(p => p.category === 'Tech');
console.log('Tech products count:', techProducts.length);

// 2. map(): Extract product names
const productNames = products.map(p => p.name);
console.log('Product names:', productNames);

// 3. reduce(): Calculate total inventory price sum
const totalPrice = products.reduce((acc, p) => acc + p.price, 0);
console.log('Total inventory price: $', totalPrice);

// 4. Chaining filter() -> map()
const cheapTechNames = products
  .filter(p => p.category === 'Tech' && p.price < 200)
  .map(p => p.name);
console.log('Cheap Tech names (<$200):', cheapTechNames);


console.log('\n=== 3. Searching Arrays (find, some, every) ===');

const expensiveItem = products.find(p => p.price > 1000);
console.log('Expensive item found:', expensiveItem?.name);

const hasCheapItems = products.some(p => p.price < 50);
console.log('Has items under $50?:', hasCheapItems);

const allHighlyRated = products.every(p => p.rating >= 4.0);
console.log('All products rated >= 4.0?:', allHighlyRated);

console.log('=== Script 03 Completed ===');
