class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 8;
    this.speed = 140;
    this.maxHealth = 100;
    this.health = 100;
    this.aimAngle = 0;
    this.fireCooldown = 0;
    this.fireRate = 0.18;
    this.walkPhase = 0;
    this.muzzleFlashTimer = 0;
    this.moving = false;
  }

  update(dt, bullets) {
    let dx = 0;
    let dy = 0;
    if (Input.isDown('ArrowUp')) dy -= 1;
    if (Input.isDown('ArrowDown')) dy += 1;
    if (Input.isDown('ArrowLeft')) dx -= 1;
    if (Input.isDown('ArrowRight')) dx += 1;

    this.moving = dx !== 0 || dy !== 0;
    if (this.moving) {
      const len = Math.hypot(dx, dy);
      dx /= len;
      dy /= len;
      this.x += dx * this.speed * dt;
      this.y += dy * this.speed * dt;
      this.walkPhase += dt * 10;
    }

    this.x = clamp(this.x, this.radius, GAME_WIDTH - this.radius);
    this.y = clamp(this.y, this.radius, GAME_HEIGHT - this.radius);

    this.aimAngle = Math.atan2(Input.mouseY - this.y, Input.mouseX - this.x);

    if (this.fireCooldown > 0) this.fireCooldown -= dt;
    if (this.muzzleFlashTimer > 0) this.muzzleFlashTimer -= dt;

    if (Input.mouseDown && this.fireCooldown <= 0) {
      this.fireCooldown = this.fireRate;
      this.muzzleFlashTimer = 0.06;
      const gunLen = 16;
      const bx = this.x + Math.cos(this.aimAngle) * gunLen;
      const by = this.y + Math.sin(this.aimAngle) * gunLen;
      bullets.push(new Bullet(bx, by, this.aimAngle));
    }
  }

  takeDamage(amount) {
    this.health = Math.max(0, this.health - amount);
  }

  draw(ctx) {
    PlayerRenderer.draw(ctx, this);
  }
}
