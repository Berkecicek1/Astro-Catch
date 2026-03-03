// PlayStation consoles as enemies

class Enemy {
  constructor(_x, _y, _img) {
    this.x = _x;
    this.y = _y;
    this.img = _img;
    this.speed = random(1, 4);
    this.size = random(50, 70);
    this.rotation = random(-0.02, 0.02);
  }

  update() {
    this.y += this.speed;
    
    if (this.y > height + 100) {
      this.y = random(-200, -50);
      this.x = random(50, width - 50);
    }
  }

  display() {
    push();
    translate(this.x, this.y);
    rotate(this.rotation);
    imageMode(CENTER);
    image(this.img, 0, 0, this.size, this.size);
    pop();
  }
}