class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    const angle = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 60;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.life = 0.35 + Math.random() * 0.25;
    this.age = 0;
    this.color = color;
    this.size = 2 + Math.random() * 2;
  }

  update(dt) {
    this.age += dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.vx *= 0.9;
    this.vy *= 0.9;
  }

  get dead() {
    return this.age >= this.life;
  }

  draw(ctx) {
    const alpha = Math.max(0, 1 - this.age / this.life);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
    ctx.globalAlpha = 1;
  }
}

function spawnDeathBurst(particles, x, y, color, count = 10) {
  for (let i = 0; i < count; i++) particles.push(new Particle(x, y, color));
}
