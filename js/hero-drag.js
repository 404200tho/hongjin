let dragTarget = null;
let offsetX = 0;
let offsetY = 0;
let zCounter = 10;

const floatParams = new Map();

function getPointer(e) {
  return e.touches ? e.touches[0] : e;
}

function copyPositions() {
  const lines = [];
  document.querySelectorAll('.draggable').forEach(el => {
    lines.push(`${el.dataset.id} → left: ${el.style.left}, top: ${el.style.top}`);
  });
  const text = lines.join('\n');
  navigator.clipboard.writeText(text).then(() => alert('위치 복사 완료!\n\n' + text));
}

function savePositions() {
  const positions = {};
  document.querySelectorAll('.draggable').forEach(el => {
    positions[el.dataset.id] = { left: el.style.left, top: el.style.top };
  });
  localStorage.setItem('hero-positions', JSON.stringify(positions));
}

function loadPositions() {
  const saved = localStorage.getItem('hero-positions');
  if (!saved) return;
  const positions = JSON.parse(saved);
  document.querySelectorAll('.draggable').forEach(el => {
    const pos = positions[el.dataset.id];
    if (pos) {
      el.style.left = pos.left;
      el.style.top = pos.top;
    }
  });
}

function initFloat() {
  document.querySelectorAll('.draggable').forEach(el => {
    floatParams.set(el, {
      ampX:   8  + Math.random() * 6,
      ampY:   6  + Math.random() * 6,
      speedX: 0.00025 + Math.random() * 0.00015,
      speedY: 0.00020 + Math.random() * 0.00015,
      phaseX: Math.random() * Math.PI * 2,
      phaseY: Math.random() * Math.PI * 2,
    });
  });
  requestAnimationFrame(animateFloat);
}

function animateFloat(t) {
  document.querySelectorAll('.draggable').forEach(el => {
    if (el === dragTarget) return;
    const p = floatParams.get(el);
    const dx = Math.sin(t * p.speedX + p.phaseX) * p.ampX;
    const dy = Math.cos(t * p.speedY + p.phaseY) * p.ampY;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  });
  requestAnimationFrame(animateFloat);
}

function startDrag(e) {
  e.preventDefault();
  dragTarget = e.currentTarget;
  dragTarget.classList.add('is-dragging');
  dragTarget.style.transform = 'none';

  zCounter++;
  dragTarget.style.zIndex = zCounter;

  const pointer = getPointer(e);
  const rect = dragTarget.getBoundingClientRect();
  offsetX = pointer.clientX - rect.left;
  offsetY = pointer.clientY - rect.top;

  document.addEventListener('mousemove', onDrag);
  document.addEventListener('mouseup', endDrag);
  document.addEventListener('touchmove', onDrag, { passive: false });
  document.addEventListener('touchend', endDrag);
}

function onDrag(e) {
  if (!dragTarget) return;
  e.preventDefault();

  const pointer = getPointer(e);
  const hero = document.getElementById('hero');
  const heroRect = hero.getBoundingClientRect();

  const x = pointer.clientX - heroRect.left - offsetX;
  const y = pointer.clientY - heroRect.top - offsetY;

  dragTarget.style.left = x + 'px';
  dragTarget.style.top = y + 'px';
}

function endDrag() {
  if (!dragTarget) return;
  dragTarget.classList.remove('is-dragging');
  dragTarget = null;

  savePositions();

  document.removeEventListener('mousemove', onDrag);
  document.removeEventListener('mouseup', endDrag);
  document.removeEventListener('touchmove', onDrag);
  document.removeEventListener('touchend', endDrag);
}

document.querySelectorAll('.draggable').forEach((el, i) => {
  el.dataset.id = 'obj-' + (i + 2);
  el.addEventListener('mousedown', startDrag);
  el.addEventListener('touchstart', startDrag, { passive: false });
});

loadPositions();
initFloat();
