// js/game.js - main world & loop
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const WORLD = {
  width: canvas.width,
  height: canvas.height,
  time: 0,
  assets: { images: {}, sounds: {} },
  enemies: [],
  projectiles: [],
  boss: null,
  muted: false
};

let player, ui, input = {left:false,right:false,up:false,down:false,shoot:false}, levelIndex = 0, levelsData = [];

function spawnEnemy(type='basic', x=null, y=-60){
  const img = WORLD.assets.images['enemy1'];
  const e = new Enemy(x !== null ? x : rand(50, WORLD.width-100), y, img, type);
  WORLD.enemies.push(e);
}

function spawnFromLevel(lvl){
  // level JSON contains spawns array with time and type
  lvl.spawns.forEach(s=>{
    setTimeout(()=> spawnEnemy(s.type, s.x || rand(40, WORLD.width-80), s.y || -60), Math.floor(s.time*1000));
  });
}

function startLevel(i){
  if(!levelsData[i]) return;
  ui.showStory("Nivel " + (i+1) + ": " + (levelsData[i].title || 'Oleada enemiga'));
  WORLD.enemies = [];
  WORLD.boss = null;
  levelIndex = i;
  ui.setLevel(i+1);
  // spawn according to level
  spawnFromLevel(levelsData[i]);
  // if level has boss flag, spawn later
  if(levelsData[i].bossAt) {
    setTimeout(()=>{
      const bossImg = WORLD.assets.images['boss'];
      WORLD.boss = new Boss((WORLD.width-220)/2, 20, bossImg, WORLD.assets.sounds);
    }, Math.floor(levelsData[i].bossAt*1000));
  }
}

function loadLevelsAndStart(levels){
  levelsData = levels;
  // auto start level 0 after assets loaded
  startLevel(0);
}

function update(dt){
  WORLD.time += dt;
  // player update
  player.update(dt, input, WORLD);
  // update enemies
  for(let i=WORLD.enemies.length-1;i>=0;i--){
    const e = WORLD.enemies[i];
    e.update(dt, WORLD);
    // check collision with player's projectiles
    for(let j=player.projectiles.length-1;j>=0;j--){
      const p = player.projectiles[j];
      if(p.body.intersects(e.body)){
        e.health -= 1; player.projectiles.splice(j,1);
        if(e.health <= 0){
          WORLD.enemies.splice(i,1);
          player.score += 100;
          ui.setScore(player.score);
          if(WORLD.assets.sounds['explosion'] && !WORLD.muted){ WORLD.assets.sounds['explosion'].currentTime = 0; WORLD.assets.sounds['explosion'].play(); }
        }
        break;
      }
    }
    // if enemy reaches bottom - damages player
    if(e.body.y > WORLD.height + 80){
      WORLD.enemies.splice(i,1);
      player.lives -= 1;
      ui.setLives(player.lives);
      if(player.lives <= 0){ gameOver(); return; }
    }
    // collision enemy <-> player
    if(e.body.intersects(player.body)){
      WORLD.enemies.splice(i,1);
      player.lives -= 1;
      ui.setLives(player.lives);
      if(player.lives <= 0){ gameOver(); return; }
    }
  }

  // boss update & collisions
  if(WORLD.boss){
    WORLD.boss.update(dt, WORLD);
    // boss projectiles hit player
    for(let i=WORLD.boss.projectiles.length-1;i>=0;i--){
      const bp = WORLD.boss.projectiles[i];
      if(bp.body.intersects(player.body)){
        WORLD.boss.projectiles.splice(i,1);
        player.lives -= 1;
        ui.setLives(player.lives);
        if(player.lives <= 0){ gameOver(); return; }
      }
    }
    // player projectiles hit boss
    for(let j=player.projectiles.length-1;j>=0;j--){
      const p = player.projectiles[j];
      if(p.body.intersects(WORLD.boss.body)){
        WORLD.boss.health -= 1;
        player.projectiles.splice(j,1);
        ui.setScore(player.score += 50);
        if(WORLD.boss.health <= 0){
          // boss defeated -> next level
          WORLD.boss = null;
          ui.showStory("¡Jefe derrotado! Avanzando...");
          setTimeout(()=> { startLevel(levelIndex+1); }, 1500);
          return;
        }
      }
    }
  }

  // end-of-wave: if no enemies and no boss and level spawns done -> next level
  if(WORLD.enemies.length === 0 && !WORLD.boss){
    // check if remaining spawns are done by time; for simplicity progress after timeout
    if(levelsData[levelIndex] && !levelsData[levelIndex].bossAt){
      // progress to next level after a small pause
      setTimeout(()=> startLevel(levelIndex+1), 1500);
    }
  }
}

function draw(){
  // background
  const bg = WORLD.assets.images['background'];
  if(bg) ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);
  else { ctx.fillStyle = '#001a2b'; ctx.fillRect(0,0,canvas.width,canvas.height); }

  // draw enemies
  WORLD.enemies.forEach(e=>e.draw(ctx));
  // draw boss
  if(WORLD.boss) WORLD.boss.draw(ctx);
  // draw player
  player.draw(ctx);
  // HUD handled via DOM
}

let last = performance.now();
let running = false;

function loop(t){
  if(!running) return;
  const dt = (t - last)/1000; last = t;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

function startGame(assets, levels){
  WORLD.assets = assets;
  ui = new UI();
  player = new Player((WORLD.width-64)/2, WORLD.height - 110, assets.images['ship'], assets.sounds);
  ui.setLives(player.lives);
  ui.setScore(player.score);
  ui.setLevel(1);
  loadLevelsAndStart(levels);
  running = true;
  last = performance.now();
  requestAnimationFrame(loop);
}

function gameOver(){
  running = false;
  ui.showStory("Has sido derrotado. FIN.");
}

// keyboard
window.addEventListener('keydown', e=>{
  if(e.key === 'ArrowLeft') input.left = true;
  if(e.key === 'ArrowRight') input.right = true;
  if(e.key === 'ArrowUp') input.up = true;
  if(e.key === 'ArrowDown') input.down = true;
  if(e.key === ' ') input.shoot = true;
  if(e.key === 'p') running = !running;
  if(e.key === 'm') { WORLD.muted = !WORLD.muted; }
});
window.addEventListener('keyup', e=>{
  if(e.key === 'ArrowLeft') input.left = false;
  if(e.key === 'ArrowRight') input.right = false;
  if(e.key === 'ArrowUp') input.up = false;
  if(e.key === 'ArrowDown') input.down = false;
  if(e.key === ' ') input.shoot = false;
});
