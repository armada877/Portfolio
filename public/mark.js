const rule = document.querySelector('.rule');
const mark = document.querySelector('.mark');
let width = rule.clientWidth;
let markWidth = mark.getBoundingClientRect().width;
let pointerX = null;
let lastPointerType = null;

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
  lastPointerType = event.pointerType;
  if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
    follow(event.clientX);
  }
}

function handleTouch(event) {
  if (lastPointerType !== 'pen') {
    follow(event.touches[0].clientX);
  }
}

function handleRelease(event) {
  if (lastPointerType === 'pen') return;
  if (event.touches.length > 0) {
    handleTouch(event);
    return;
  }

  mark.classList.add('returning');
  pointerX = null;
  placeMark();
}

window.addEventListener('pointermove', handlePointer);
window.addEventListener('pointerdown', handlePointer);
window.addEventListener('touchstart', handleTouch, { passive: true });
window.addEventListener('touchmove', handleTouch, { passive: true });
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
