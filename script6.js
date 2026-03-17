// DARK MODE
document.getElementById("theme-toggle").onclick = () => {
  document.body.classList.toggle("light-mode");
};

// SCROLL EFFECT
window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

// MOBILE MENU
document.getElementById("menu-toggle").onclick = () => {
  document.getElementById("navLinks").classList.toggle("active");
};

// SEARCH EXPAND
const search = document.querySelector(".search-bar");

search.addEventListener("click", () => {
  search.classList.toggle("active");
});