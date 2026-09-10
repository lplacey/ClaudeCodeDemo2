# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A browser-based retro top-down shooter game. Plain HTML/CSS/JavaScript — no framework, no bundler, no package.json, no build step.

## Commands

There is no build, lint, or test tooling in this repo. To run the game:

- Open `shooter.html` directly in a browser (double-click, or `start shooter.html` on Windows).
- No local server is required — scripts are loaded via classic `<script>` tags (not ES modules), so the page works fine from a `file://` URL.

## Architecture

**Script loading is order-dependent.** `shooter.html` loads all JS as classic (non-module) scripts, so every file shares one global scope. The load order in `shooter.html` matters and encodes the dependency graph:

```
js/utils.js        GAME_WIDTH/GAME_HEIGHT constants, clamp(), randRange()
js/assets.js        Colors palette, PlayerRenderer, EnemyRenderer, drawBackground()
js/input.js         Input singleton (keyboard + mouse state)
js/entities/particle.js
js/entities/bullet.js
js/entities/player.js
js/entities/enemy.js
js/levels.js        Levels data + WaveManager
js/ui.js            UI singleton (DOM overlay show/hide + HUD text)
js/main.js          game state machine + render/update loop (IIFE, entry point)
```

New globals (classes, constants, singletons) must be added in a file that loads before whatever consumes them.

**Rendering has no image/sprite assets.** All characters are drawn procedurally with Canvas 2D primitives (circles, rects, rotated transforms) in `js/assets.js` (`PlayerRenderer`, `EnemyRenderer`) — there are no PNGs/sprite sheets to manage. The "retro pixel" look comes from rendering the game at a low internal resolution and scaling it up: the canvas buffer is `GAME_WIDTH x GAME_HEIGHT` (480x320, set in `js/main.js`) while CSS (`css/style.css`) displays it at 960x640 with `image-rendering: pixelated`. `Input.js` mouse coordinates are converted from displayed CSS pixels back to the 480x320 buffer space — keep that conversion in sync if the CSS display size ever changes.

**Game state machine** lives in `js/main.js` as a closure over `state` (`menu` / `playing` / `transition` / `gameover`). `update(dt)` and `draw()` branch on `state`. UI overlays (menu, HUD, level-transition banner, game-over screen) are plain DOM elements in `shooter.html`, toggled via the `UI` singleton (`js/ui.js`) rather than drawn on canvas — only gameplay entities (player, enemies, bullets, particles) are canvas-rendered.

**Levels/waves**: `js/levels.js` defines `Levels`, an array of level configs, each with a `groups` list (`{ type, count, interval, delayBefore }`). `WaveManager` sequences through a level's groups, spawning one enemy of the group's type every `interval` seconds after an initial `delayBefore`, advancing to the next group once `count` is reached. A level is complete when `WaveManager.levelComplete` is true (all groups spawned) *and* the live `enemies` array is empty. `js/main.js` drives this each frame and transitions to the next level (or game-over/win if it's the last level).

**Enemies** (`js/entities/enemy.js`) are data-driven via `ENEMY_TYPES` (`grunt`, `runner`, `tank`), each with radius/speed/health/damage/score. `spawnEnemyAtEdge(type)` spawns an enemy at a random angle around the screen center at a radius large enough to be off-screen, so enemies visibly approach from many directions. Enemies always move straight toward the player's current position (simple chase AI, no pathfinding) and deal continuous contact damage (`damage * dt`) while overlapping the player's collision radius.

**Player** (`js/entities/player.js`) moves via arrow keys (normalized diagonal speed) and aims via `Input.mouseX/mouseY` (angle computed with `atan2`, independent of movement). Firing is gated by `fireCooldown`/`fireRate` and triggered by `Input.mouseDown`, so holding the mouse button auto-fires at the cooldown rate.

**Collision detection** is simple circle-vs-circle distance checks done in `js/main.js`'s `update()` (bullets vs. enemies) and inside `Enemy.update()` (enemy vs. player) — there is no spatial partitioning; fine at current entity counts but worth reconsidering if enemy counts grow significantly.
