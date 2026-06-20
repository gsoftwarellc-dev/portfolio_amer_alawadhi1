document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-links a");
  const aboutSection = document.querySelector(".about-section");

  // Show the required welcome message when a navigation menu link is clicked.
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      window.alert("Welcome to Amer Alawadhi Portfolio!");
    });
  });

  // Add a subtle hover highlight on the About section.
  if (aboutSection) {
    aboutSection.addEventListener("mouseenter", () => {
      aboutSection.classList.add("about-hovered");
    });

    aboutSection.addEventListener("mouseleave", () => {
      aboutSection.classList.remove("about-hovered");
    });
  }
});
