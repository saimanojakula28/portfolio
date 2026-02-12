// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
burger?.addEventListener("click", () => {
  mobileMenu.classList.toggle("show");
});

// Scroll reveal
const items = document.querySelectorAll(".reveal");
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("show");
  });
}, { threshold: 0.12 });
items.forEach(i => obs.observe(i));

// 3D photo tilt
const card = document.getElementById("photo3d");
if (card) {
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;   // 0..1
    const y = (e.clientY - r.top) / r.height;   // 0..1

    const rotY = clamp((x - 0.5) * 18, -14, 14);
    const rotX = clamp((0.5 - y) * 18, -14, 14);

    card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}
