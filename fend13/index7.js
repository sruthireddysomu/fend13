// Ask the user for their name with a friendly message
let userName = prompt("👋 Hi there! What's your name?");

// Check if the user entered something
if (userName && userName.trim() !== "") {
  console.log("🎉 Welcome, " + userName + "!");
} else {
  console.log("👤 Welcome, guest!");
}
