// Ask the user for length and width
let length = parseFloat(prompt("📏 Enter the length of the rectangle:"));
let width = parseFloat(prompt("📐 Enter the width of the rectangle:"));

// Check for valid inputs
if (isNaN(length) || isNaN(width)) {
  console.log("❌ Invalid input. Please enter numeric values.");
} else {
  // Calculate area and perimeter
  let area = length * width;
  let perimeter = 2 * (length + width);

  // Log the results
  console.log("✅ Rectangle Calculations:");
  console.log("Length:", length);
  console.log("Width:", width);
  console.log("Area:", area);
  console.log("Perimeter:", perimeter);
}
