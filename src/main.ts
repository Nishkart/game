import './styles.css'
import { Game } from './game/Game'

// register SW for PWA (best-effort)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

const canvas = document.getElementById('game') as HTMLCanvasElement;
const game = new Game(canvas);

function loop(t: number) {
  game.update(t);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// Simple keyboard controls
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'a') game.input.left = true;
  if (e.key === 'ArrowRight' || e.key === 'd') game.input.right = true;
  if (e.key === 'ArrowUp' || e.key === 'w') game.input.boost = true;
});
window.addEventListener('keyup', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'a') game.input.left = false;
  if (e.key === 'ArrowRight' || e.key === 'd') game.input.right = false;
  if (e.key === 'ArrowUp' || e.key === 'w') game.input.boost = false;
});

// Basic touch controls
let touchX: number | null = null;
window.addEventListener('touchstart', (e) => {
  touchX = e.touches[0].clientX;
});
window.addEventListener('touchmove', (e) => {
  if (touchX === null) return;
  const dx = e.touches[0].clientX - touchX;
  game.input.left = dx < -10;
  game.input.right = dx > 10;
});
window.addEventListener('touchend', () => {
  touchX = null;
  game.input.left = game.input.right = false;
});
