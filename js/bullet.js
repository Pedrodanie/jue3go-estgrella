// js/bullet.js
class Projectile {
  constructor(x,y,w,h,vy,sound){
    this.body = new Body(x,y,w,h);
    this.body.vy = vy || -500;
    this.sound = sound;
  }
  update(dt){
    this.body.y += this.body.vy * dt;
  }
  draw(ctx){
    ctx.fillStyle = '#fffb6b';
    ctx.fillRect(this.body.x, this.body.y, this.body.w, this.body.h);
  }
}
