const hoverPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const page = document.documentElement;

window.addEventListener('pointermove', (event) => {
  if (!hoverPointer.matches || event.pointerType !== 'mouse') {
    return;
  }

  page.style.setProperty('--mark-x', `${event.clientX}px`);
});

hoverPointer.addEventListener('change', () => {
  page.style.removeProperty('--mark-x');
});
