let bugs = [];
let numbugs = 15;

let trees = [];
let numtrees = 10;

let night;
let glowing;
let flicker = 1;

function windowResized(){
  resizeCanvas(windowWidth, windowHeight,WEBGL);
  
}
//------------------------------------------------
//--------------SETUP------------------------------
//------------------------------------------------
async function setup() {
  let cnv = createCanvas(windowWidth, windowHeight, WEBGL);

night = await loadSound("owl_clip.wav");
glowing = await loadSound("glow_sound.wav");
  
  for(i=0;i<numbugs;i++){
    let x = width;
    let y = height;
  
    let size = random(4,40);
    let speed = random(.0001,.001);
    let startPoint = random(10,400);
    
    let bug = new Bug(x,y,size,speed,startPoint);
    bugs.push(bug);
  }

   for(i=0;i<numtrees;i++){
    let treeX = random(0, width);
    let treeY = random( height/2, height);
    let treeZ = map(treeY, height/2, height, -300, 0);
     
    //make tree taller than canvas
    let minHeight = treeY + 50;                        
    let maxHeight = treeY + height * 0.6; 
    let treeHeight = random(minHeight, maxHeight);
    let treeWidth = random(10,30);
     
    let tree = new Tree(treeX,treeY,treeZ,treeHeight, treeWidth);
    trees.push(tree);
  }
 
}
//------------------------------------------------
//--------------DRAW------------------------------
//------------------------------------------------

function draw() {
  background(5, 6, 36);
stroke('gray');

line (width*-2, height*.01, -300, width*2, height*.01, -300)
 ambientLight(40, 50, 80);        // soft moonlight fill
  directionalLight(180, 200, 255, -0.3, -1, -0.2);
  directionalLight(120, 140, 200, 0.5, -0.5, 0.3);
pointLight(200, 220, 255, 300, -300, -500);
 moon(300, -300, -500, 80);
  
  for(let bug of bugs){
    bug.move();
    bug.show();
  }
  for(let tree of trees){
    tree.show();
  }
  flicker = lerp(flicker, 1, 0.08); //fade back to normal 
  firefly(mouseX, mouseY, 30, 20);
 
   
}

//====================================================
//========= moon==================
//===================================
function moon(x,y,z,size){
 push();
  translate(x,y,z);
  noLights();
  
  //moonglow
  
  fill(255,255,255,30)
  noStroke();
  circle(0, 0, size *2);
 
  //moon
   fill('white');
   sphere( size*.5, 10, 10);
 

    
 pop();
}
//====================================================
//========= firefly==================
//===================================
function firefly(x, y, z, size) {
  push();
//lighting/color
  noLights();
  // WEBGL uses the center of the canvas as (0,0)
  translate(x - width / 2, y - height / 2, z);

   
    //draw the halo
    noStroke();
    fill(255,255,197,120*flicker); 
    circle(0, 0, size * 2.4*flicker);

    //draw the bug
    fill(71, 32, 0);
    noStroke();
    circle(-7,-2,8);
    circle(0,-0,10);
    ellipse(4,0,16,8)
    stroke('black');
    noFill();
   arc(-20, 0, 25, 25,225, 0, OPEN);
 // rotate(QUARTER_PI);
  fill('yellow');
  ellipse(5, 5, 8, 4, 6);
  

  pop();
}
//------------------------------------------------
//--------------AUDIO------------------------------
//------------------------------------------------

function mousePressed(){
  glowing.play();
 flicker = 2.5;
}

function keyPressed() {
  if (keyCode === 32) {  
    night.play();
  night.loop();
  }
}
