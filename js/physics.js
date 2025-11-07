// js/physics.js - simple bodies + AABB collision
class Body {
  constructor(x,y,w,h){
    this.x = x; this.y = y; this.w = w; this.h = h;
    this.vx = 0; this.vy = 0;
  }
  aabb(){ return {left:this.x, top:this.y, right:this.x+this.w, bottom:this.y+this.h}; }
  intersects(other){
    const a = this.aabb(), b = other.aabb();
    return !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom);
  }
}
