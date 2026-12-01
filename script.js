// 1. Rotating word in the headline
const words = ['solutions', 'processes', 'products', 'cool stuff'];
const wordEl = document.getElementById('word');
let i = 0;
setInterval(() => {
  wordEl.classList.add('out');
  setTimeout(() => {
    i = (i + 1) % words.length;
    wordEl.textContent = words[i];
    wordEl.classList.remove('out');
  }, 250);
}, 2200);

// 2. Scrolling skills ticker (edit this list to change it)
const skills = ['Requirements', 'Analyze', 'Next.js', 'UI Design', 'Animation', 'Tailwind', 'JavaScript', 'Figma'];
const ticker = document.getElementById('ticker');
// Repeated so the loop is seamless
[...skills, ...skills, ...skills, ...skills].forEach((s) => {
  const span = document.createElement('span');
  span.textContent = s + ' ✦';
  ticker.appendChild(span);
});

// 3. Spotlight that follows the mouse
const page = document.querySelector('.page');
const spot = document.getElementById('spotlight');
page.addEventListener('mousemove', (e) => {
  const r = page.getBoundingClientRect();
  spot.style.left = (e.clientX - r.left - 300) + 'px';
  spot.style.top = (e.clientY - r.top - 300) + 'px';
});

// 4. Sections fade in as you scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// 5. Current year in the footer
document.getElementById('year').textContent = new Date().getFullYear();
