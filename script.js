document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute("href"));
    if (t) t.scrollIntoView({ behavior: "smooth" });
  });
});
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.style.opacity = "1"; });
}, { threshold: 0.1 });
document.querySelectorAll("section").forEach(s => {
  s.style.opacity = "0";
  s.style.transition = "opacity 0.6s ease-out";
  observer.observe(s);
});