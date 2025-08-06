// String
let myString = "Hello, Sruthi!";
console.log("String:", myString, "| Type:", typeof myString);

// Number
let myNumber = 2025;
console.log("Number:", myNumber, "| Type:", typeof myNumber);

// Boolean
let myBoolean = true;
console.log("Boolean:", myBoolean, "| Type:", typeof myBoolean);

// Null
let myNull = null;
console.log("Null:", myNull, "| Type:", typeof myNull); // Note: typeof null is "object" (quirk)

// Undefined
let myUndefined;
console.log("Undefined:", myUndefined, "| Type:", typeof myUndefined);

// Symbol
let mySymbol = Symbol("unique");
console.log("Symbol:", mySymbol.toString(), "| Type:", typeof mySymbol);

// Object
let myObject = {
  name: "Sruthi",
  role: "Web Developer",
  skills: ["HTML", "CSS", "JavaScript"]
};
console.log("Object:", myObject, "| Type:", typeof myObject);
