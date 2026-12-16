const rule = document.querySelector('.rule');
const mark = document.querySelector('.mark');
let width = rule.clientWidth;
let markWidth = mark.getBoundingClientRect().width;
let pointerX = null;

function placeMark() {
  const x = pointerX === null
    ? (width - markWidth) / 2
    : Math.max(0, Math.min(width - markWidth, pointerX - rule.getBoundingClientRect().left - markWidth / 2));
  mark.style.transform = `translate3d(${x}px, 0, 0)`;
}

function handlePointer(event) {
  if (event.pointerType === 'touch') {
    pointerX = null;
  } else if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
    pointerX = event.clientX;
  } else {
    return;
  }

  placeMark();
}

window.addEventListener('pointermove', handlePointer);
window.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'touch') {
    handlePointer(event);
  }
});

function updateLayout() {
  width = rule.clientWidth;
  markWidth = mark.getBoundingClientRect().width;
  placeMark();
}

window.addEventListener('resize', updateLayout);
document.fonts.addEventListener('loadingdone', updateLayout);

placeMark();
