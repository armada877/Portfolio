const projects = document.querySelector('.project-list');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !motionPreference.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.1 });

  projects.classList.add('reveal-ready');
  [...projects.children].forEach((project, index) => {
    project.style.setProperty('--reveal-delay', `${index * 60}ms`);
    observer.observe(project);
  });

  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches) {
      projects.classList.remove('reveal-ready');
      observer.disconnect();
    }
  });
}
