// Clickable button class

class Button {
  constructor(_x, _y, _width, _height, _label, _color) {
    this.x = _x;
    this.y = _y;
    this.width = _width;
    this.height = _height;
    this.label = _label;
    this.color = _color;
    this.isPressed = false;
  }

  isMouseOver() {
    return (mouseX > this.x - this.width/2 &&
            mouseX < this.x + this.width/2 &&
            mouseY > this.y - this.height/2 &&
            mouseY < this.y + this.height/2);
  }

  handleMousePress() {
    if (this.isMouseOver()) {
      this.isPressed = true;
      return true;
    }
    return false;
  }

  handleMouseRelease(callback) {
    if (this.isPressed && this.isMouseOver()) {
      this.isPressed = false;
      if (callback) callback();
      return true;
    }
    this.isPressed = false;
    return false;
  }

  display() {
    push();
    rectMode(CENTER);
    
    if (this.isPressed) {
      fill(red(this.color) - 50, green(this.color) - 50, blue(this.color) - 50);
    } else {
      fill(this.color);
    }
    
    rect(this.x, this.y, this.width, this.height, 10);
    
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(24);
    text(this.label, this.x, this.y);
    pop();
  }
}