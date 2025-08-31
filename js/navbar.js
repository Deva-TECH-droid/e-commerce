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

// const loginLink = document.getElementById("loginLink");
// const logoutLink = document.getElementById("logoutLink");

// // Check if user is logged in (localStorage has "user")
// function checkAuth() {
//   const user = JSON.parse(localStorage.getItem("user"));
//   if (user) {
//     loginLink.style.display = "none"; // hide login
//     logoutLink.style.display = "inline-block"; // show logout
//   } else {
//     loginLink.style.display = "inline-block"; // show login
//     logoutLink.style.display = "none"; // hide logout
//   }
// }

// // Run on page load
// checkAuth();

// // Handle logout
// logoutLink.addEventListener("click", () => {
//   localStorage.removeItem("user"); // clear saved user
//   alert("Logged out!");
//   checkAuth(); // update UI
// });

const loginItem = document.getElementById("loginLink");
const userMenu = document.getElementById("userMenu");
const avatarBtn = document.getElementById("avatarBtn");
const dropdownMenu = document.getElementById("dropdownMenu");
const logoutBtn = document.getElementById("logoutBtn");

// Toggle dropdown on avatar click
avatarBtn.addEventListener("click", () => {
  dropdownMenu.style.display =
    dropdownMenu.style.display === "block" ? "none" : "block";
});

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
  if (!userMenu.contains(e.target)) {
    dropdownMenu.style.display = "none";
  }
});

// Check auth on page load
function checkAuth() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user) {
    loginItem.style.display = "none";
    userMenu.style.display = "inline-block";

    const letter = user.username ? user.username.charAt(0).toUpperCase() : "U";
    document.getElementById("avatarLetter").textContent = letter;
    // avatarBtn.innerText = `${user.username}`;
    // Generate avatar based on username initials
    // const avatarImg = user.username
    //   ? `https://ui-avatars.com/api/?name=${encodeURIComponent(
    //       user.username
    //     )}&background=ff6b6b&color=fff`
    //   : `https://ui-avatars.com/api/?name=U&background=ff6b6b&color=fff`;
    // document.querySelector(".avatar").src = avatarImg;
  } else {
    loginItem.style.display = "inline-block";
    userMenu.style.display = "none";
  }
}

// Logout
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("user");
  alert("Logged out!");
  checkAuth();
});

// Run check
checkAuth();
