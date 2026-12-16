const rule = document.querySelector('.rule');
const mark = document.querySelector('.mark');
const name = document.querySelector('h1');
const phone = window.matchMedia('(max-width: 600px)');

function sizeName() {
  document.documentElement.style.removeProperty('--name-size');
  if (!phone.matches) return;

  const context = document.createElement('canvas').getContext('2d');
  const style = getComputedStyle(name);
  context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const textWidth = context.measureText(name.textContent).width;
  const size = parseFloat(style.fontSize) * (document.documentElement.clientWidth - 32) / textWidth;
  document.documentElement.style.setProperty('--name-size', `${size}px`);
}

sizeName();
let width = rule.clientWidth;
let markWidth = mark.getBoundingClientRect().width;
let pointerX = null;

function placeMark() {
  const x = pointerX === null
    ? (width - markWidth) / 2
    : Math.max(0, Math.min(width - markWidth, pointerX - markWidth / 2));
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
  sizeName();
  width = rule.clientWidth;
  markWidth = mark.getBoundingClientRect().width;
  placeMark();
}

window.addEventListener('resize', updateLayout);
document.fonts.addEventListener('loadingdone', updateLayout);

placeMark();
