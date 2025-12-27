window.onload = function () {
  const username = localStorage.getItem("username");
  if (username) {
    document.getElementById("username").textContent = username;
  } else {
    document.getElementById("username").textContent = "Guest";
  }
};

// Toggle hamburger menu visibility
document.getElementById("hamburger").addEventListener("click", function () {
  const navLinks = document.getElementById("navLinks");
  const hamburger = document.getElementById("hamburger");

  if (navLinks.style.display === "flex") {
    navLinks.style.display = "none";
    hamburger.innerHTML = "&#9776;"; // Hamburger icon
  } else {
    navLinks.style.display = "flex";
    hamburger.innerHTML = "&#10006;"; // Close icon
  }
});

// Toggle My Profile and My Trips options
document.getElementById("myProfileBtn").addEventListener("click", function () {
  toggleOptions("profileOptions", "myProfileBtn");
});

document.getElementById("myTripsBtn").addEventListener("click", function () {
  toggleOptions("tripOptions", "myTripsBtn");
});

function toggleOptions(optionId, btnId) {
  const options = document.getElementById(optionId);
  const button = document.getElementById(btnId);

  if (options.classList.contains("hidden")) {
    options.classList.remove("hidden");
    button.innerHTML = button.innerHTML.replace("▼", "▲");
  } else {
    options.classList.add("hidden");
    button.innerHTML = button.innerHTML.replace("▲", "▼");
  }
}
