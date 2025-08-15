const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');
const pointsDisplay = document.getElementById('points');
const clearBtn = document.getElementById('clearBtn');
const saveBtn = document.getElementById('saveBtn');

const bgMusic = document.getElementById('bgMusic');
const drawSound = document.getElementById('drawSound');
const clickSound = document.getElementById('clickSound');
const pointSound = document.getElementById('pointSound');

canvas.width = window.innerWidth * 0.8;
canvas.height = window.innerHeight * 0.6;

let drawing = false;
let points = 0;

// Música de fondo automática
bgMusic.volume = 0.3;
bgMusic.play();

// Evento de dibujo
canvas.addEventListener('mousedown', (e) => {
  drawing = true;
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
  drawSound.currentTime = 0;
  drawSound.play();
});

canvas.addEventListener('mouseup', () => {
  drawing = false;
  ctx.closePath();
  points += Math.floor(Math.random() * 10) + 1;
  pointsDisplay.textContent = `Puntos: ${points}`;
  pointSound.currentTime = 0;
  pointSound.play();
});

canvas.addEventListener('mousemove', (e) => {
  if (!drawing) return;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.strokeStyle = `hsl(${Math.random() * 360}, 100%, 50%)`;
  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
});

// Botones
clearBtn.addEventListener('click', () => {
  clickSound.currentTime = 0;
  clickSound.play();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

saveBtn.addEventListener('click', () => {
  clickSound.currentTime = 0;
  clickSound.play();
  const image = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = image;
  link.download = 'mi_dibujo.png';
  link.click();
});