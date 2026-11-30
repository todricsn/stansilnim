const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
if (!motionPreference.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('motion-wait');
      observer.unobserve(entry.target);
    }
  });
  const panels = document.querySelectorAll('.lead, .hero figure, .stats, .lower section, #quiz > div, footer');
  panels.forEach((panel, index) => {
    if (index < 3) panel.style.setProperty('--entry-delay', (index * 55) + 'ms');
    panel.classList.add('motion-ready', 'motion-wait');
    observer.observe(panel);
  });
  motionPreference.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    panels.forEach(panel => panel.classList.remove('motion-ready', 'motion-wait'));
  });
}
