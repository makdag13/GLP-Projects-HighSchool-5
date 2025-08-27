const menuOpen = document.getElementById("menu-open");
const menuClose = document.getElementById("menu-close");
const mobileNav = document.getElementById("mobile-nav");

menuOpen.addEventListener("click", () => {
    mobileNav.classList.add("active");
    menuOpen.style.display = "none";
    menuClose.style.display = "inline-block";
});

menuClose.addEventListener("click", () => {
    mobileNav.classList.remove("active");
    menuOpen.style.display = "inline-block";
    menuClose.style.display = "none";
});