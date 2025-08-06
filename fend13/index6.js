// ------------------------------
// Part 1: Comparison Operators
// ------------------------------
let a = 15;
let b = 10;

console.log("Comparison Results:");
console.log("a == b:", a == b);         // false
console.log("a === b:", a === b);       // false
console.log("a != b:", a != b);         // true
console.log("a !== b:", a !== b);       // true
console.log("a > b:", a > b);           // true
console.log("a < b:", a < b);           // false
console.log("a >= b:", a >= b);         // true
console.log("a <= b:", a <= b);         // false

// ------------------------------
// Part 2: Assignment Operators
// ------------------------------
let score = 10;
console.log("\nInitial score:", score);

score += 5;  // score = score + 5
console.log("After += 5:", score);

score *= 2;  // score = score * 2
console.log("After *= 2:", score);

score -= 3;  // score = score - 3
console.log("After -= 3:", score);
