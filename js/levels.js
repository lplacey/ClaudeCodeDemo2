const Levels = [
  {
    name: 'Level 1',
    groups: [
      { type: 'grunt', count: 5, interval: 1.1, delayBefore: 0.6 },
      { type: 'grunt', count: 6, interval: 0.9, delayBefore: 2.5 },
    ],
  },
  {
    name: 'Level 2',
    groups: [
      { type: 'grunt', count: 5, interval: 0.9, delayBefore: 0.5 },
      { type: 'runner', count: 6, interval: 0.6, delayBefore: 2 },
      { type: 'grunt', count: 4, interval: 0.7, delayBefore: 2 },
    ],
  },
  {
    name: 'Level 3',
    groups: [
      { type: 'runner', count: 8, interval: 0.5, delayBefore: 0.5 },
      { type: 'tank', count: 2, interval: 1.5, delayBefore: 2 },
      { type: 'grunt', count: 6, interval: 0.6, delayBefore: 2 },
    ],
  },
  {
    name: 'Level 4',
    groups: [
      { type: 'tank', count: 3, interval: 1.2, delayBefore: 0.5 },
      { type: 'runner', count: 10, interval: 0.4, delayBefore: 2 },
      { type: 'grunt', count: 8, interval: 0.5, delayBefore: 2 },
    ],
  },
  {
    name: 'Level 5 - Final Wave',
    groups: [
      { type: 'grunt', count: 8, interval: 0.4, delayBefore: 0.5 },
      { type: 'runner', count: 10, interval: 0.35, delayBefore: 1.5 },
      { type: 'tank', count: 5, interval: 1.0, delayBefore: 1.5 },
    ],
  },
];

class WaveManager {
  constructor(level) {
    this.level = level;
    this.groupIndex = 0;
    this.spawnedInGroup = 0;
    this.finishedSpawning = level.groups.length === 0;
    this.timer = this.finishedSpawning ? 0 : level.groups[0].delayBefore;
  }

  update(dt, enemies) {
    if (this.finishedSpawning) return;
    const group = this.level.groups[this.groupIndex];
    this.timer -= dt;
    if (this.timer <= 0) {
      enemies.push(spawnEnemyAtEdge(group.type));
      this.spawnedInGroup++;
      this.timer = group.interval;
      if (this.spawnedInGroup >= group.count) {
        this.groupIndex++;
        this.spawnedInGroup = 0;
        if (this.groupIndex >= this.level.groups.length) {
          this.finishedSpawning = true;
        } else {
          this.timer = this.level.groups[this.groupIndex].delayBefore;
        }
      }
    }
  }

  get levelComplete() {
    return this.finishedSpawning;
  }
}
