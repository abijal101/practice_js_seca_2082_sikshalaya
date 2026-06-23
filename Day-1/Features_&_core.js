// Task 1 – Variables and Template Literals
const firstName = "Abijal";
const lastName = "Subedi";
const greeting = `Hello, ${firstName} ${lastName}!`;
console.log(greeting);


// Task 2 – let and const Scope
{
  let letVar = "Abijal's let variable";
  const constVar = "Abijal's const variable";
  console.log(letVar);   // works fine inside block
  console.log(constVar); // works fine inside block
}



// Task 3 – Arrow Function Simple
const greet = (name) => `Hello, ${name}!`;
console.log(greet("Abijal Subedi"));


// Task 4 – Arrow Function with Multiple Parameters
const multiply = (a, b) => a * b;
console.log(`Abijal's multiplication result:`, multiply(5, 6));



// Task 5 – Object Destructuring
const person = { name: "Abijal Subedi", age: 20, country: "Nepal" };
const { name, country } = person;
console.log(name, country);



// Task 6 – Array Destructuring
const abijalScores = [10, 20, 30, 40];
const [first, second] = abijalScores;
console.log("Abijal's first two scores:", first, second);


// Task 7 – Default Parameters
function sayHello(name = "Guest") {
  return `Hello, ${name}!`;
}
console.log(sayHello("Abijal Subedi")); // Hello, Abijal Subedi!
console.log(sayHello());                // Hello, Guest!


// Task 8 – Rest Operator (Sum of Numbers)
function sumAll(...numbers) {
  return numbers.reduce((sum, n) => sum + n, 0);
}
console.log("Abijal's sum:", sumAll(1, 2, 3, 4));


// Task 9 – Spread Operator with Arrays
const abijalArr1 = [1, 2, 3];
const abijalArr2 = [4, 5];
const merged = [...abijalArr1, ...abijalArr2];
console.log("Abijal's merged array:", merged);



// Task 10 – Merge and Destructure Objects
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const mergedObj = { ...obj1, ...obj2, owner: "Abijal Subedi" };
const { a, d, owner } = mergedObj;
console.log(a, d, owner);
