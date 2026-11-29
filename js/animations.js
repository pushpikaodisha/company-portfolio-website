document.addEventListener('DOMContentLoaded', () => {
  const animateCounter = (el) => {
    if (el.dataset.counted) return;
    el.dataset.counted = 'true';
    const target = parseInt(el.getAttribute('data-target'), 10) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 30));
    const timer = setInterval(() => {
      current = Math.min(target, current + step);
      el.textContent = `${current}${suffix}`;
      if (current >= target) clearInterval(timer);
    }, 25);
  };

  document.querySelectorAll('.counter[data-target]').forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      animateCounter(el);
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      if (entry.target.classList.contains('counter')) {
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-on-scroll, .fade-in-up, .counter[data-target]').forEach((el) => observer.observe(el));
});
