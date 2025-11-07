// js/enemy.js
class Enemy {
  constructor(x,y,img,type='basic'){
    this.img = img;
    this.type = type;
    this.body = new Body(x,y,56,56);
    this.health = type==='basic'?1:3;
    this.speed = type==='basic'?120:90;
    if(type==='fast') this.speed = 180;
    if(type==='bossminion') this.speed = 80;
  }

  update(dt, world){
    // behaviour by type
    if(this.type==='basic' || this.type==='fast'){
      this.body.y += this.speed * dt;
      // horizontal drift
      this.body.x += Math.sin(world.time * 2 + this.body.y/60) * 20 * dt;
    } else {
      // simple movement down
      this.body.y += this.speed * dt;
    }
  }

  draw(ctx){
    if(this.img) ctx.drawImage(this.img, this.body.x, this.body.y, this.body.w, this.body.h);
    else { ctx.fillStyle='#ff6666'; ctx.fillRect(this.body.x, this.body.y, this.body.w, this.body.h); }
  }
}
