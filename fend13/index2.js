console.log("=== Using var ===");
var language = "JavaScript";
console.log("Before reassignment:", language);
language = "TypeScript"; // ✅ Allowed
console.log("After reassignment:", language);

console.log("\n=== Using let ===");
let framework = "React";
console.log("Before reassignment:", framework);
framework = "Vue"; // ✅ Allowed
console.log("After reassignment:", framework);

console.log("\n=== Using const ===");
const version = "ES6";
console.log("Before reassignment:", version);

try {
  version = "ES2020"; // ❌ Not allowed — throws error
  console.log("After reassignment:", version);
} catch (error) {
  console.error("Reassignment error:", error.message);
}
