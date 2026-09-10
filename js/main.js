(function () {
  const canvas = document.getElementById('game-canvas');
  canvas.width = GAME_WIDTH;
  canvas.height = GAME_HEIGHT;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  Input.init(canvas);
  UI.init();

  const STATE = { MENU: 'menu', PLAYING: 'playing', TRANSITION: 'transition', GAMEOVER: 'gameover' };
  let state = STATE.MENU;

  let player = null;
  let bullets = [];
  let enemies = [];
  let particles = [];
  let waveManager = null;
  let levelIndex = 0;
  let score = 0;
  let transitionTimer = 0;
  let transitionNext = 0;

  function startGame() {
    player = new Player(GAME_WIDTH / 2, GAME_HEIGHT / 2);
    bullets = [];
    enemies = [];
    particles = [];
    score = 0;
    levelIndex = 0;
    startLevel(levelIndex);
    UI.hideAll();
    UI.showHUD();
    state = STATE.PLAYING;
  }

  function startLevel(idx) {
    waveManager = new WaveManager(Levels[idx]);
  }

  function goToTransition(nextLevelIdx, text) {
    state = STATE.TRANSITION;
    transitionTimer = 1.6;
    transitionNext = nextLevelIdx;
    UI.showTransition(text);
  }

  function update(dt) {
    if (state === STATE.PLAYING) {
      player.update(dt, bullets);
      waveManager.update(dt, enemies);

      bullets.forEach((b) => b.update(dt));
      enemies.forEach((e) => e.update(dt, player));
      particles.forEach((p) => p.update(dt));

      for (const b of bullets) {
        if (b.dead) continue;
        for (const e of enemies) {
          if (e.dead) continue;
          const dist = Math.hypot(b.x - e.x, b.y - e.y);
          if (dist < b.radius + e.radius) {
            e.takeDamage(b.damage);
            b.dead = true;
            if (e.dead) {
              score += e.score;
              spawnDeathBurst(particles, e.x, e.y, e.color);
            }
            break;
          }
        }
      }

      bullets = bullets.filter((b) => !b.dead);
      enemies = enemies.filter((e) => !e.dead);
      particles = particles.filter((p) => !p.dead);

      UI.updateHUD(player, Levels[levelIndex].name, score, enemies.length);

      if (player.health <= 0) {
        state = STATE.GAMEOVER;
        UI.hideHUD();
        UI.showGameOver(score, false);
        return;
      }

      if (waveManager.levelComplete && enemies.length === 0) {
        if (levelIndex + 1 < Levels.length) {
          goToTransition(levelIndex + 1, 'LEVEL ' + (levelIndex + 2) + ' INCOMING');
        } else {
          state = STATE.GAMEOVER;
          UI.hideHUD();
          UI.showGameOver(score, true);
        }
      }
    } else if (state === STATE.TRANSITION) {
      transitionTimer -= dt;
      particles.forEach((p) => p.update(dt));
      particles = particles.filter((p) => !p.dead);
      if (transitionTimer <= 0) {
        levelIndex = transitionNext;
        startLevel(levelIndex);
        UI.hideTransition();
        state = STATE.PLAYING;
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    drawBackground(ctx);
    if (state === STATE.PLAYING || state === STATE.TRANSITION) {
      enemies.forEach((e) => e.draw(ctx));
      particles.forEach((p) => p.draw(ctx));
      if (player) player.draw(ctx);
      bullets.forEach((b) => b.draw(ctx));
    }
  }

  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.033, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    draw();
    requestAnimationFrame(loop);
  }

  document.getElementById('play-btn').addEventListener('click', startGame);
  document.getElementById('retry-btn').addEventListener('click', startGame);
  document.getElementById('menu-btn').addEventListener('click', () => {
    state = STATE.MENU;
    UI.showMenu();
  });

  UI.showMenu();
  requestAnimationFrame(loop);
})();
