const page = document.documentElement;

window.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
    return;
  }

  page.style.setProperty('--mark-x', `${event.clientX}px`);
});
