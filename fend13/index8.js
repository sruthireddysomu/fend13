// Declare variables of different types
let name = "Sruthi";         // string
let age = 22;                // number
let isStudent = true;        // boolean
let hobbies = ["coding", "reading"]; // object (array)
let address = null;          // object (special case)
let score;                   // undefined
let greet = function() {     // function
  return "Hello!";
};

// Log the data types using typeof
console.log("Type of name:", typeof name);         // string
console.log("Type of age:", typeof age);           // number
console.log("Type of isStudent:", typeof isStudent); // boolean
console.log("Type of hobbies:", typeof hobbies);   // object
console.log("Type of address:", typeof address);   // object (null is a special case)
console.log("Type of score:", typeof score);       // undefined
console.log("Type of greet:", typeof greet);       // function
