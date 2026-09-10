const GAME_WIDTH = 480;
const GAME_HEIGHT = 320;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function randRange(min, max) {
  return min + Math.random() * (max - min);
}
