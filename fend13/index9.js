// Example 1: Number vs String
let num = 5;
let str = "5";

console.log("num == str:", num == str);     // true (values are equal, types are coerced)
console.log("num === str:", num === str);   // false (types are different)

// Example 2: Boolean vs Number
let bool = true;
let one = 1;

console.log("bool == one:", bool == one);   // true (true is coerced to 1)
console.log("bool === one:", bool === one); // false (boolean vs number)

// Example 3: Null vs Undefined
let a = null;
let b = undefined;

console.log("null == undefined:", a == b);     // true (treated as loosely equal)
console.log("null === undefined:", a === b);   // false (different types)

// Example 4: Strict match
let x = 10;
let y = 10;

console.log("x == y:", x == y);     // true
console.log("x === y:", x === y);   // true
