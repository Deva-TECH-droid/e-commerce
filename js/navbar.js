// Navbar
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Optional: handle dropdown click in mobile
const dropdownParents = document.querySelectorAll("#nav-links li");
dropdownParents.forEach((li) => {
  li.addEventListener("click", () => {
    li.classList.toggle("active");
  });
});

// Remove "show" on desktop resize
function handleResize() {
  if (window.innerWidth > 1024) {
    navLinks.classList.remove("show");
  }
}

window.addEventListener("resize", handleResize);

// Run once on load too
handleResize();

const loginLink = document.getElementById("loginLink");
const logoutLink = document.getElementById("logoutLink");

// Check if user is logged in (localStorage has "user")
function checkAuth() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user) {
    loginLink.style.display = "none"; // hide login
    logoutLink.style.display = "inline-block"; // show logout
  } else {
    loginLink.style.display = "inline-block"; // show login
    logoutLink.style.display = "none"; // hide logout
  }
}

// Run on page load
checkAuth();

// Handle logout
logoutLink.addEventListener("click", () => {
  localStorage.removeItem("user"); // clear saved user
  alert("Logged out!");
  checkAuth(); // update UI
});
