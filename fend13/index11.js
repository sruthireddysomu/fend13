// Declare a variable without assigning a value
let user;

// Check if the variable is undefined
if (typeof user === "undefined") {
  console.log("⚠️ Variable 'user' is undefined. Using fallback value...");
  user = "Guest"; // Assign a fallback value
}

// Log the final value
console.log("👤 Welcome, " + user + "!");
