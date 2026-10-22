
class Bug{

  constructor(x,y,size,speed,startPoint){
    this.x = x;
    this.y = y;
   // this.z = random(-300, 300);
    this.size = size;
    this.speed = speed;
    this.startPoint = startPoint;

    //noise offsets
    this.xOffset = random(0, 1000);
    this.yOffset = random(2000, 3000);
    this.zOffset = random(4000,5000);

    // Z movement speed (can be + or -)
    this.zSpeed = random(-0.6, 0.6);

    //pulse parameters
    this.pulseSpeed = random(0.02, 0.09);
    this.pulsePhase = random(TWO_PI); // glow starts at different point
    this.pulseAmp = random(0.8, 1.3);
    this.baseGlow = random(18,60);
  }

  
  move(){
    let start = frameCount * this.speed;
    
    this.x = width*noise(this.xOffset+start);
   
    this.y = map(
      noise(this.yOffset + start), 0, 1, height/2+this.size, height-this.size);

   this.z = map(noise(this.zOffset + start * 0.2), 0, 1, -400, 400);
  }

  show(){
    push();
emissiveMaterial(255,255,180,0.9);
    let depthScale = map(this.z, -400, 400, 1.4, 0.6);
    
    //time-based pulse of the glow
    let t = frameCount * this.pulseSpeed + this.pulsePhase;
    let pulse = (sin(t) +1) /2;

    //scale glow values by pulse
    let glowBlur = this.baseGlow * (0.3 +0.9*pulse) * this.pulseAmp;
    let haloSize = this.size * (1.1 + 0.9 * pulse);
    let glowAlpha = 0.06 + 0.25 * pulse;
    
translate(-width/2, -height/2, this.z);

    
    drawingContext.shadowBlur = 40;
    drawingContext.shadowColor = 'rgba(255,255,180,0.9)';

    //draw the halo
    noStroke();
    fill(255,255,197,220*pulse); 
    circle(this.x, this.y, haloSize);

    drawingContext.shadowBlur = 0;

    
    //draw the bug
    fill(71, 32, 0);
    noStroke();
    circle(this.x,this.y,this.size/8);

    pop();
  }
 
}