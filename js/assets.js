const Colors = {
  floor: '#1b1f2a',
  floorLine: '#242938',
  bullet: '#ffe066',
  bulletCore: '#fff6d0',
  playerBody: '#4a5a2a',
  playerDark: '#2f3a1a',
  playerSkin: '#d8b48c',
  gunDark: '#333333',
  muzzle: '#fff2a8',
};

const PlayerRenderer = {
  draw(ctx, p) {
    // legs (walk cycle) - drawn under body, fixed orientation
    const legSwing = p.moving ? Math.sin(p.walkPhase) * 4 : 0;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.fillStyle = Colors.playerDark;
    ctx.fillRect(-6, 2 + legSwing, 4, 8);
    ctx.fillRect(2, 2 - legSwing, 4, 8);

    // body
    ctx.beginPath();
    ctx.fillStyle = Colors.playerBody;
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = Colors.playerDark;
    ctx.stroke();

    // head
    ctx.beginPath();
    ctx.fillStyle = Colors.playerSkin;
    ctx.arc(0, -1, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // gun + muzzle flash, rotated to face the mouse cursor
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.aimAngle);
    ctx.fillStyle = Colors.gunDark;
    ctx.fillRect(2, -2, 14, 4);
    ctx.fillRect(0, -3, 5, 6);
    if (p.muzzleFlashTimer > 0) {
      ctx.fillStyle = Colors.muzzle;
      ctx.beginPath();
      ctx.arc(17, 0, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  },
};

const EnemyRenderer = {
  draw(ctx, e) {
    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.rotate(e.facingAngle || 0);

    // legs (walk cycle), local +x is the forward/facing direction
    const legOffset = Math.sin(e.walkPhase) * e.radius * 0.35;
    ctx.fillStyle = e.dark;
    ctx.fillRect(-e.radius * 0.6, legOffset - 2, e.radius * 0.5, 4);
    ctx.fillRect(-e.radius * 0.6, -legOffset - 2, e.radius * 0.5, 4);

    // body
    ctx.beginPath();
    ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : e.color;
    ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = e.dark;
    ctx.stroke();

    // eyes (forward-facing)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(e.radius * 0.4, -e.radius * 0.3, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(e.radius * 0.4, e.radius * 0.3, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.arc(e.radius * 0.55, -e.radius * 0.3, 0.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(e.radius * 0.55, e.radius * 0.3, 0.8, 0, Math.PI * 2); ctx.fill();

    if (e.type === 'tank') {
      ctx.fillStyle = '#8892a6';
      ctx.fillRect(-e.radius * 0.3, -e.radius * 1.1, e.radius * 0.6, e.radius * 0.4);
    }
    if (e.type === 'runner') {
      ctx.fillStyle = '#f1c40f';
      ctx.beginPath();
      ctx.moveTo(-e.radius * 0.9, 0);
      ctx.lineTo(-e.radius * 1.4, -e.radius * 0.4);
      ctx.lineTo(-e.radius * 1.4, e.radius * 0.4);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // health bar once damaged
    if (e.health < e.maxHealth) {
      const w = e.radius * 2;
      const x = e.x - e.radius;
      const y = e.y - e.radius - 8;
      ctx.fillStyle = '#000';
      ctx.fillRect(x - 1, y - 1, w + 2, 5);
      ctx.fillStyle = '#3ecb45';
      ctx.fillRect(x, y, w * Math.max(0, e.health / e.maxHealth), 3);
    }
  },
};

function drawBackground(ctx) {
  ctx.fillStyle = Colors.floor;
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  ctx.strokeStyle = Colors.floorLine;
  ctx.lineWidth = 1;
  const step = 32;
  for (let x = 0; x <= GAME_WIDTH; x += step) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, GAME_HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y <= GAME_HEIGHT; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(GAME_WIDTH, y + 0.5);
    ctx.stroke();
  }
}
