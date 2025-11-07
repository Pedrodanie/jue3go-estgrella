// levelManager.js
class LevelManager {
  constructor(levelsData){
    this.levels = levelsData;
    this.current = 0;
    this.timer = 0;
  }
  update(dt, world){
    this.timer += dt;
    const level = this.levels[this.current];
    if (!level) return;
    // spawn rules: level.spawns = [{time:1.2, type:'basic', x:900,y:...}, ...]
    while (level.spawns.length && this.timer >= level.spawns[0].time) {
      const s = level.spawns.shift();
      const enemy = new Enemy(s.x || world.width, s.y || rand(20, world.height-100), world.assets.images['enemy1'], s.type);
      world.enemies.push(enemy);
    }
    // finish condition: when spawns empty and enemies cleared -> next level
    if (level.spawns.length === 0 && world.enemies.length === 0) {
      this.next(world);
    }
  }
  next(world){
    this.current++;
    this.timer = 0;
    if (this.current >= this.levels.length) {
      // game win
      world.ui.showPanel("¡HAS SALVADO LA GALAXIA!\nFelicidades comandante.");
    } else {
      world.ui.setLevel(this.current + 1);
    }
  }
}
