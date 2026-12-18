// The animation page's script: a transition, a 3-second timer, a relative time, a canvas drawn on every
// frame, and a timer in a worker.

const box = document.querySelector('.slide-box');
document.getElementById('move-the-box').addEventListener('click', () => {
  box.classList.toggle('slide-box--moved');
});

const message = document.querySelector('.timed-message');
setTimeout(() => {
  message.hidden = true;
}, 3000);

const ago = document.querySelector('.ago');
const postedAt = Date.now() - Number(ago.dataset.postedMinutesAgo) * 60 * 1000;
const relabel = () => {
  ago.textContent = `${Math.round((Date.now() - postedAt) / 60000)} minutes ago`;
};
relabel();
setInterval(relabel, 30000);

const ticks = document.querySelector('.worker-ticks');
const worker = new Worker('/js/clock-worker.js');
worker.addEventListener('message', (event) => {
  ticks.textContent = String(event.data);
});

const canvas = document.querySelector('.frames');
const context = canvas.getContext('2d');
let count = 0;
const draw = (time) => {
  count += 1;
  canvas.dataset.frames = String(count);
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#c47f3d';
  const x = (Math.sin(time / 500) + 1) * ((canvas.width - 20) / 2);
  context.fillRect(x, 20, 20, 20);
  requestAnimationFrame(draw);
};
requestAnimationFrame(draw);
