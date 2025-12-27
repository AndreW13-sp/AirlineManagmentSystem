// Load valid users from localStorage or fallback to default
let validUsers = JSON.parse(localStorage.getItem("validUsers")) || {
  Swaraj: "user1@123",
  Anupama: "user2@123",
  user345: "user3@123",
};

// Handle login button click
document.getElementById("login-btn").addEventListener("click", function () {
  let userId = document.getElementById("userid").value;
  let password = document.getElementById("password").value;
  let errorMessage = document.getElementById("error-message");

  // Clear previous messages
  errorMessage.style.display = "none";
  errorMessage.innerHTML = "";

  // Validate input
  if (!/^[a-zA-Z0-9]+$/.test(userId)) {
    errorMessage.innerHTML = "User ID should be alphanumeric.";
    errorMessage.style.display = "block";
  } else if (!(userId in validUsers)) {
    errorMessage.innerHTML = "User Not Found. Register Now!";
    errorMessage.style.display = "block";
  } else if (validUsers[userId] !== password) {
    errorMessage.innerHTML = "Invalid Password.";
    errorMessage.style.display = "block";
  } else {
    // Store username in localStorage and redirect to home page
    localStorage.setItem("username", userId);
    window.location.href = "home.html";
  }
});
