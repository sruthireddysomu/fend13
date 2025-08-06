// Declare a constant
const PI = 3.14;

try {
  // Attempt to reassign the constant
  PI = 3.14159;
} catch (error) {
  // Catch and log the error
  console.log("❌ Error: Cannot reassign a constant.");
  console.log("🔍 Details:", error.message);
}

// Confirm original value
console.log("✅ PI remains:", PI);
