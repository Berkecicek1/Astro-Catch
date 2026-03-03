/// PS5 ASTRONOT GAME
// Game Dev Tutorial Assignment

let gameState = "intro"; // intro, playing, end

// images
let ps5Img, ps2Img, ps3Img, ps4Img, psLogoImg, astroImg;

// game objects
let player;
let enemies = [];
let numEnemies = 8;
let score = 0;

// timer
let timer;

function preload() {
  // load character images
  astroImg = loadImage("Astro.1.jpg");
  ps5Img = loadImage("PS5.png");
  ps2Img = loadImage("PS2.png");
  ps3Img = loadImage("PS3.png");
  ps4Img = loadImage("PS4.png");
  psLogoImg = loadImage("PSlogo.png");
}

function setup() {
  createCanvas(800, 800);
  
  // create player (astrobot)
  player = new Player(width/2, height - 100, astroImg);
  
  // create timer
  timer = new Timer();
  timer.setCountDown(30); // 30 seconds
}

function draw() {
  if (gameState === "intro") {
    drawIntroScreen();
  } else if (gameState === "playing") {
    playGame();
  } else if (gameState === "end") {
    drawEndScreen();
  }
}

function drawIntroScreen() {
  // background
  background(20, 30, 50);
  
  // title with PS logo
  imageMode(CENTER);
  image(psLogoImg, width/2, 120, 150, 150);
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(48);
  text("PS5'S REVENGE", width/2, 220);
  
  textSize(20);
  text("Help Astro Bot catch all PlayStation consoles!", width/2, 300);
  text("Use LEFT and RIGHT arrows to move", width/2, 350);
  text("Catch them before time runs out!", width/2, 400);
  
  // draw play button
  fill(0, 150, 255);
  rectMode(CENTER);
  rect(width/2, 500, 200, 80, 20);
  
  fill(255);
  textSize(30);
  text("PLAY", width/2, 500);
  
  // show enemies that will appear
  textSize(16);
  text("Enemies:", width/2, 600);
  
  image(ps5Img, width/2 - 100, 650, 50, 50);
  image(ps2Img, width/2 - 30, 650, 50, 50);
  image(ps3Img, width/2 + 40, 650, 50, 50);
  image(ps4Img, width/2 + 110, 650, 50, 50);
}

function playGame() {
  // background
  background(30, 40, 60);
  
  // update timer
  timer.update();
  
  // display score and timer
  fill(255);
  textSize(24);
  text("Score: " + score, 100, 50);
  timer.draw(width - 100, 50);
  
  // move player with arrow keys
  if (keyIsDown(LEFT_ARROW)) {
    player.moveLeft();
  }
  if (keyIsDown(RIGHT_ARROW)) {
    player.moveRight();
  }
  
  // display player
  player.display();
  
  // update and display enemies
  for (let i = enemies.length - 1; i >= 0; i--) {
    enemies[i].update();
    enemies[i].display();
    
    // check collision
    if (player.checkCollision(enemies[i])) {
      enemies.splice(i, 1);
      score += 10;
      
      // add new enemy
      let randomImg = random([ps5Img, ps2Img, ps3Img, ps4Img]);
      enemies.push(new Enemy(random(width), random(-200, -50), randomImg));
    }
  }
  
  // check if time is up
  if (timer.isFinished) {
    gameState = "end";
  }
  
  // check if all enemies caught
  if (enemies.length === 0) {
    gameState = "end";
  }
}

function drawEndScreen() {
  // background
  background(40, 20, 30);
  
  // result text
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(48);
  
  if (score >= 80) {
    text("CONGRATS!", width/2, 200);
    textSize(24);
    text("You caught all PlayStation consoles!", width/2, 300);
  } else {
    text("GAME OVER", width/2, 200);
    textSize(24);
    text("Final Score: " + score, width/2, 300);
  }
  
  // draw restart button
  fill(255, 100, 100);
  rectMode(CENTER);
  rect(width/2, 500, 200, 80, 20);
  
  fill(255);
  textSize(30);
  text("RESTART", width/2, 500);
  
  // show final score
  textSize(20);
  text("Thanks for playing!", width/2, 650);
}

function mousePressed() {
  if (gameState === "intro") {
    // check play button click
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 &&
        mouseY > 460 && mouseY < 540) {
      startGame();
    }
  } else if (gameState === "end") {
    // check restart button click
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 &&
        mouseY > 460 && mouseY < 540) {
      gameState = "intro";
    }
  }
}

function startGame() {
  gameState = "playing";
  score = 0;
  
  // start timer
  timer.start();
  
  // create enemies
  enemies = [];
  for (let i = 0; i < numEnemies; i++) {
    let randomImg = random([ps5Img, ps2Img, ps3Img, ps4Img]);
    enemies.push(new Enemy(random(width), random(-200, -50), randomImg));
  }
}

function keyPressed() {
  // save screenshot with S key
  if (key === 's' || key === 'S') {
    save('game_screenshot.png');
  }
}