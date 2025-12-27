document.getElementById("register-btn").addEventListener("click", function () {
  let firstName = document.getElementById("first-name").value;
  let lastName = document.getElementById("last-name").value;
  let dob = document.getElementById("dob").value;
  let email = document.getElementById("email").value;
  let address = document.getElementById("address").value;
  let contact = document.getElementById("contact").value;

  // Validate input fields
  if (!firstName || !lastName || !dob || !email || !address || !contact) {
    alert("Please fill out all required fields.");
    return;
  }

  // After validating the contact, prompt for username and password
  let username = prompt("Please enter a username:");
  if (!username) {
    alert("Username is required!");
    return;
  }

  let password = prompt("Please set your password:");
  if (!password) {
    alert("Password is required!");
    return;
  }

  // Retrieve current valid users from localStorage
  let validUsers = JSON.parse(localStorage.getItem("validUsers")) || {};

  // Add new user if username doesn't exist
  if (username in validUsers) {
    alert("Username already exists! Please log in.");
  } else {
    validUsers[username] = password;
    localStorage.setItem("validUsers", JSON.stringify(validUsers));
    alert("Registration successful! Please log in.");
    window.location.href = "login.html"; // Redirect to login page after registration
  }
});
