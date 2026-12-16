const rule = document.querySelector('.rule');
const mark = document.querySelector('.mark');
let width = rule.clientWidth;
let markWidth = mark.getBoundingClientRect().width;
let pointerX = null;
let pointerDownType = null;
const fingers = new Set();

function placeMark() {
  const x = pointerX === null
    ? (width - markWidth) / 2
    : Math.max(0, Math.min(width - markWidth, pointerX - rule.getBoundingClientRect().left - markWidth / 2));
  mark.style.transform = `translate3d(${x}px, 0, 0)`;
}

function follow(x) {
  mark.classList.remove('returning');
  pointerX = x;
  placeMark();
}

function handlePointer(event) {
  if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
    follow(event.clientX);
  }
}

function firstFinger(touches) {
  return [...touches].find((touch) => fingers.has(touch.identifier));
}

function handleTouchStart(event) {
  if (pointerDownType !== 'pen') {
    for (const touch of event.changedTouches) fingers.add(touch.identifier);
  }
  handleTouchMove(event);
}

function handleTouchMove(event) {
  const finger = firstFinger(event.touches);
  if (finger) follow(finger.clientX);
}

function handleRelease(event) {
  const released = [...event.changedTouches].filter((touch) => fingers.delete(touch.identifier));
  if (released.length === 0) return;
  if (firstFinger(event.touches)) {
    handleTouchMove(event);
    return;
  }

  mark.classList.add('returning');
  pointerX = null;
  placeMark();
}

window.addEventListener('pointermove', handlePointer);
window.addEventListener('pointerdown', (event) => {
  pointerDownType = event.pointerType;
  handlePointer(event);
});
window.addEventListener('touchstart', handleTouchStart, { passive: true });
window.addEventListener('touchmove', handleTouchMove, { passive: true });
window.addEventListener('touchend', handleRelease, { passive: true });
window.addEventListener('touchcancel', handleRelease, { passive: true });

function updateLayout() {
  width = rule.clientWidth;
  markWidth = mark.getBoundingClientRect().width;
  placeMark();
}

window.addEventListener('resize', updateLayout);
document.fonts.addEventListener('loadingdone', updateLayout);

placeMark();
