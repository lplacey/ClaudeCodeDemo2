const ENEMY_TYPES = {
  grunt: { radius: 9, speed: 50, health: 30, damage: 18, color: '#2e5d34', dark: '#1c3a20', score: 10 },
  runner: { radius: 6, speed: 95, health: 10, damage: 10, color: '#c0392b', dark: '#7a2018', score: 15 },
  tank: { radius: 13, speed: 30, health: 70, damage: 25, color: '#5b4b8a', dark: '#372c56', score: 25 },
};

class Enemy {
  constructor(x, y, type) {
    const cfg = ENEMY_TYPES[type];
    this.type = type;
    this.x = x;
    this.y = y;
    this.radius = cfg.radius;
    this.speed = cfg.speed;
    this.health = cfg.health;
    this.maxHealth = cfg.health;
    this.damage = cfg.damage;
    this.color = cfg.color;
    this.dark = cfg.dark;
    this.score = cfg.score;
    this.walkPhase = Math.random() * 10;
    this.facingAngle = 0;
    this.hitFlash = 0;
    this.dead = false;
  }

  update(dt, player) {
    const dx = player.x - this.x;
    const dy = player.y - this.y;
    const dist = Math.hypot(dx, dy) || 1;
    this.facingAngle = Math.atan2(dy, dx);
    this.x += (dx / dist) * this.speed * dt;
    this.y += (dy / dist) * this.speed * dt;
    this.walkPhase += dt * 8;
    if (this.hitFlash > 0) this.hitFlash -= dt;

    if (dist < this.radius + player.radius) {
      player.takeDamage(this.damage * dt);
    }
  }

  takeDamage(amount) {
    this.health -= amount;
    this.hitFlash = 0.08;
    if (this.health <= 0) this.dead = true;
  }

  draw(ctx) {
    EnemyRenderer.draw(ctx, this);
  }
}

function spawnEnemyAtEdge(type) {
  const angle = Math.random() * Math.PI * 2;
  const r = Math.max(GAME_WIDTH, GAME_HEIGHT) * 0.75;
  const cx = GAME_WIDTH / 2;
  const cy = GAME_HEIGHT / 2;
  const x = cx + Math.cos(angle) * r;
  const y = cy + Math.sin(angle) * r;
  return new Enemy(x, y, type);
}
