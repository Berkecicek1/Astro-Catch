// PS5.js - Player class (Astro Bot)

class Player {
  constructor(_x, _y, _img) {
    this.x = _x;
    this.y = _y;
    this.img = _img;
    this.size = 80;
    this.speed = 7;
  }

  moveLeft() {
    this.x -= this.speed;
    if (this.x < this.size/2) {
      this.x = this.size/2;
    }
  }

  moveRight() {
    this.x += this.speed;
    if (this.x > width - this.size/2) {
      this.x = width - this.size/2;
    }
  }

  display() {
    imageMode(CENTER);
    image(this.img, this.x, this.y, this.size, this.size);
  }

  checkCollision(enemy) {
    let d = dist(this.x, this.y, enemy.x, enemy.y);
    return d < (this.size/2 + enemy.size/2);
  }
}