const projectSection = document.querySelector('.projects');
const projectStage = document.querySelector('.project-stage');
const stageMark = document.querySelector('.stage-mark');
const panels = [...document.querySelectorAll('.project-panel')];
const labels = [...document.querySelectorAll('.project-labels a')];
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let sectionTop = 0;
let scrollRange = 1;
let pendingFrame = null;

function renderStage() {
  pendingFrame = null;
  if (motionPreference.matches) return;

  const progress = Math.max(0, Math.min(1, (window.scrollY - sectionTop) / scrollRange));
  const position = progress * (panels.length - 1);
  const active = Math.round(position);
  stageMark.style.transform = `translate3d(${position * 100}%, 0, 0)`;

  panels.forEach((panel, index) => {
    const distance = index - position;
    panel.style.transform = `translate3d(${distance * 100}%, 0, 0)`;
    panel.style.opacity = `${1 - Math.min(1, Math.abs(distance)) * 0.35}`;
    panel.inert = index !== active;
    panel.setAttribute('aria-hidden', `${index !== active}`);
    if (index === active) labels[index].setAttribute('aria-current', 'true');
    else labels[index].removeAttribute('aria-current');
  });
}

function scheduleStage() {
  if (!motionPreference.matches && pendingFrame === null) {
    pendingFrame = requestAnimationFrame(renderStage);
  }
}

function measureStage() {
  sectionTop = projectSection.getBoundingClientRect().top + window.scrollY;
  scrollRange = Math.max(1, projectSection.offsetHeight - projectStage.offsetHeight);
  scheduleStage();
}

function configureStage() {
  if (pendingFrame !== null) cancelAnimationFrame(pendingFrame);
  pendingFrame = null;
  projectSection.classList.toggle('scroll-stage', !motionPreference.matches);

  if (motionPreference.matches) {
    stageMark.style.removeProperty('transform');
    panels.forEach((panel, index) => {
      panel.style.removeProperty('transform');
      panel.style.removeProperty('opacity');
      panel.inert = false;
      panel.removeAttribute('aria-hidden');
      labels[index].removeAttribute('aria-current');
    });
  } else {
    measureStage();
  }
}

labels.forEach((label, index) => {
  label.addEventListener('click', (event) => {
    if (motionPreference.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.scrollTo({ top: sectionTop + scrollRange * index / (panels.length - 1), behavior: 'instant' });
    scheduleStage();
  });
});

window.addEventListener('scroll', scheduleStage, { passive: true });
window.addEventListener('resize', measureStage);
motionPreference.addEventListener('change', configureStage);
configureStage();
