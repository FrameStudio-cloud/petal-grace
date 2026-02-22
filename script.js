// Nav scroll effect
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
});

// Reveal on scroll
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 80);
      }
    });
  },
  { threshold: 0.1 }
);
reveals.forEach((el) => observer.observe(el));

// Form submit
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector(".btn-submit");
  btn.textContent = "Message Sent ✓";
  btn.style.background = "#7a6e63";
  setTimeout(() => {
    btn.textContent = "Send Message →";
    btn.style.background = "";
  }, 3000);
}
