let g = -100; 
let gSpeed = 0.01;
let rings = [];
let numRings = 700; 
let Base= 560; 
let Size = 0.92;
let StrokeWeight= 12;  
let color = 800;

function setup() {
  createCanvas(400, 400);
  rectMode(CENTER);
  noFill();
  strokeWeight(StrokeWeight);
  colorMode(HSB, 360, 100, 100);

  for (let i = 0; i < numRings; i++) {
    rings[i] = new Ring(width/2, height/2, Base, i);
  }
}

function draw() {
  background(0);
  blendMode(BLEND);
  for (let i = 0; i < rings.length; i++) {
    rings[i].display();
    rings[i].update();
  }

  g += gSpeed;
  if (g > 1) g -= 1;    
}

class Ring {
  constructor(x, y, baseSize, index) {
    this.x = x;
    this.y = y;
    this.base = baseSize;
    this.index = index;
  }
  
  display() {
    push();
    translate(this.x, this.y);

    let n = this.index + g;
    let s = this.base * pow(Size, n);

    let ColorP = n * color;
    let hue = (ColorP * (360 / numRings)) % 360;
    
    if (this.index % 2 === 0) {
      stroke(hue, 100, 100);
    } else {
      stroke((hue + 180) % 360, 80, 100); 
    }
    rect(0, 0, s, s);
    pop();
  }
  update() {
  }
}

