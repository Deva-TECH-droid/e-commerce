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
