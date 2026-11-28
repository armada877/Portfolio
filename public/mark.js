const rule = document.querySelector('.rule');
const mark = document.querySelector('.mark');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let width = rule.clientWidth;
let markWidth = Math.min(120, width);
let current = (width - markWidth) / 2;
let target = current;
let pointerX = null;
let frame = null;
let previousTime = 0;

function clampPosition(position) {
  return Math.max(0, Math.min(width - markWidth, position));
}

function render() {
  mark.style.transform = `translate3d(${current}px, 0, 0)`;
}

function stop() {
  if (frame !== null) {
    cancelAnimationFrame(frame);
    frame = null;
  }
}

function jump() {
  stop();
  current = target;
  render();
}

function animate(time) {
  frame = null;
  const elapsed = Math.max(0, time - previousTime);
  previousTime = time;
  current += (target - current) * (1 - Math.pow(0.8, elapsed / (1000 / 60)));

  if (Math.abs(target - current) < 0.1) {
    current = target;
    render();
    return;
  }

  render();
  frame = requestAnimationFrame(animate);
}

function move() {
  if (reducedMotion.matches || Math.abs(target - current) < 0.1) {
    jump();
    return;
  }

  if (frame === null) {
    previousTime = performance.now();
    frame = requestAnimationFrame(animate);
  }
}

function handlePointer(event) {
  if (event.pointerType === 'touch') {
    pointerX = null;
    target = (width - markWidth) / 2;
    jump();
    return;
  }

  if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
    return;
  }

  pointerX = event.clientX;
  target = clampPosition(pointerX - markWidth / 2);
  move();
}

window.addEventListener('pointermove', handlePointer);
window.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'touch') {
    handlePointer(event);
  }
});

window.addEventListener('resize', () => {
  width = rule.clientWidth;
  markWidth = Math.min(120, width);
  target = pointerX === null ? (width - markWidth) / 2 : clampPosition(pointerX - markWidth / 2);
  current = clampPosition(current);
  render();

  if (pointerX === null) {
    jump();
  } else {
    move();
  }
});

reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    jump();
  }
});

render();
