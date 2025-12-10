// Простой и лёгкий снег
const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const flakes = [];
const FLAKES_COUNT = Math.min(140, Math.floor(window.innerWidth / 10)); // адаптация к ширине

function spawnFlake() {
  const size = Math.random() * 2.2 + 0.8;       // радиус
  const speedY = Math.random() * 0.9 + 0.4;     // вертикальная скорость
  const driftX = Math.random() * 0.6 - 0.3;     // боковой дрейф
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height;
  flakes.push({ x, y, size, speedY, driftX });
}

for (let i = 0; i < FLAKES_COUNT; i++) spawnFlake();

function step() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  for (const f of flakes) {
    f.y += f.speedY;
    f.x += f.driftX;
    if (f.y > canvas.height + 10) { f.y = -10; f.x = Math.random() * canvas.width; }
    if (f.x < -10) f.x = canvas.width + 10;
    if (f.x > canvas.width + 10) f.x = -10;

    ctx.beginPath();
    ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(step);
}

requestAnimationFrame(step);
