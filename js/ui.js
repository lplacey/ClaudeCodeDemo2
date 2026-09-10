const UI = {
  el: {},

  init() {
    this.el.menu = document.getElementById('menu-screen');
    this.el.hud = document.getElementById('hud');
    this.el.transition = document.getElementById('transition-screen');
    this.el.gameover = document.getElementById('gameover-screen');
    this.el.healthFill = document.getElementById('health-fill');
    this.el.scoreText = document.getElementById('score-text');
    this.el.enemiesText = document.getElementById('enemies-text');
    this.el.levelText = document.getElementById('level-text');
    this.el.transitionText = document.getElementById('transition-text');
    this.el.finalScore = document.getElementById('final-score');
    this.el.gameoverTitle = document.getElementById('gameover-title');
  },

  showMenu() {
    this.hideAll();
    this.el.menu.classList.remove('hidden');
  },

  showHUD() {
    this.el.hud.classList.remove('hidden');
  },

  hideHUD() {
    this.el.hud.classList.add('hidden');
  },

  showTransition(text) {
    this.el.transitionText.textContent = text;
    this.el.transition.classList.remove('hidden');
  },

  hideTransition() {
    this.el.transition.classList.add('hidden');
  },

  showGameOver(score, victory) {
    this.hideAll();
    this.el.gameoverTitle.textContent = victory ? 'YOU WIN!' : 'GAME OVER';
    this.el.finalScore.textContent = 'Score: ' + score;
    this.el.gameover.classList.remove('hidden');
  },

  hideAll() {
    this.el.menu.classList.add('hidden');
    this.el.transition.classList.add('hidden');
    this.el.gameover.classList.add('hidden');
  },

  updateHUD(player, levelName, score, enemiesRemaining) {
    this.el.healthFill.style.width = Math.max(0, player.health) + '%';
    this.el.scoreText.textContent = 'Score: ' + score;
    this.el.enemiesText.textContent = 'Enemies: ' + enemiesRemaining;
    this.el.levelText.textContent = levelName;
  },
};
