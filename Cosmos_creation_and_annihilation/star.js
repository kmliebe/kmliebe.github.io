class Star {
  constructor(px, py,sw, vx, vy, r1 = 255, g1= 255, b1=255) {
    this.position = createVector(px, py);
    this.velocity = createVector(vx, vy);
    this.acceleration = createVector(0, 0);

    this.r1 =r1;
    this.g1 =g1;
    this.b1 =b1;
    
    this.rot = random(TWO_PI);
    this.size = sw/4; //set by hands
    this.life = 255; //opacity
    this.done = false;
    this.rand = random() > 0.5; //half the drawn stars will move randomly
  }
  
  update() {
    this.finished();
    this.life -= 0.05; //how quickly the stars fade (aka lower the opacitty over time)
    
    if (this.rand) {
      //the random half of the stars will move by this acc
      this.acceleration = p5.Vector.random2D().mult(0.005);
    }

    //the non-random stars will move by this acc
    this.velocity.add(this.acceleration); 
    this.position.add(this.velocity);
  }
  
  display() {
    fill(this.r1,this.g1,this.b1, this.life); //color and opacity
    push();
    translate(this.position.x, this.position.y);
    rotate(this.rot);

    // drawingContext.shadowOffsetX = 5;
    // drawingContext.shadowOffsetY = -5;
    // drawingContext.shadowBlur = 10;
    // drawingContext.shadowColor = color(255, 255, 0);

    noStroke();
    //star shape
    beginShape();
    vertex(0, -this.size);
    quadraticVertex(0, 0, this.size, 0);
    quadraticVertex(0, 0, 0, this.size);
    quadraticVertex(0, 0, -this.size, 0);
    quadraticVertex(0, 0, 0, -this.size);
    endShape(CLOSE);
    
    pop();
  }
  
  finished() {
    if (this.life < 0) {
      this.done = true; //once the star fades, it's dead
    }
  }
}
 function drawStar(){
    //---------draw stars --------------
  for (let i=stars.length-1; i>=0; i--) {
    stars[i].update();
    stars[i].display();
    
    if (stars[i].done) {
      stars.splice(i, 1);
      //once the star is dead, remove it from the array
    }
  }
 }