// js/player.js
class Player {
  constructor(x,y,img,sounds){
    this.img = img; // Image object
    this.sounds = sounds || {};
    this.body = new Body(x,y,64,64);
    this.speed = 300; // px/s impulse style
    this.reload = 0;
    this.lives = 3;
    this.score = 0;
    this.projectiles = [];
  }

  update(dt, input, world){
    // simple movement (velocity directly)
    if(input.left) this.body.x -= this.speed * dt;
    if(input.right) this.body.x += this.speed * dt;
    if(input.up) this.body.y -= this.speed * dt;
    if(input.down) this.body.y += this.speed * dt;

    // clamp to screen
    this.body.x = clamp(this.body.x, 0, world.width - this.body.w);
    this.body.y = clamp(this.body.y, 0, world.height - this.body.h);

    // shooting
    this.reload -= dt;
    if(input.shoot && this.reload <= 0){
      this.reload = 0.25; // seconds
      const px = this.body.x + this.body.w/2 - 6;
      const py = this.body.y - 8;
      const proj = new Projectile(px, py, 12, 20, -700, this.sounds.shoot);
      this.projectiles.push(proj);
      if(this.sounds.shoot && !world.muted){ this.sounds.shoot.currentTime = 0; this.sounds.shoot.play(); }
    }

    // update projectiles
    for(let i = this.projectiles.length-1; i>=0; i--){
      const p = this.projectiles[i];
      p.update(dt);
      if(p.body.y + p.body.h < -50) this.projectiles.splice(i,1);
    }
  }

  draw(ctx){
    if(this.img) ctx.drawImage(this.img, this.body.x, this.body.y, this.body.w, this.body.h);
    else { ctx.fillStyle='#00ffff'; ctx.fillRect(this.body.x,this.body.y,this.body.w,this.body.h); }
    this.projectiles.forEach(p=>p.draw(ctx));
  }
}

