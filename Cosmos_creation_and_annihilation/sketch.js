
//--------background color
let r =6;
let g= 13;
let b = 84;

//--------draw stars
let stars = [];

//--------ml5
let video;
//--------arduino
let sensorVal;
let pot = 0;
let pot2 = 0;
let pot3 = 0;


async function setup() {
  createCanvas(windowWidth, windowHeight);
  port = createSerial();
  
//--------------mL5-----------
  //ml5 access the webcam
  video = createCapture(VIDEO, { flipped: true});
  video.size(windowWidth, windowHeight);
 
  video.hide();


   // Initialize HandPose model with flipped video input
  handPose = await ml5.handPose({ flipped: true,  maxHands: 2});
  // Start detecting hands
  handPose.detectStart(video, gotHands);
  connections = handPose.getConnections();
  painting = createGraphics(640, 480);
  painting.clear();

   
}

function draw() {
  
background(r,g,b);

  // ------------ Read incoming sensor data from Arduino---------
   if (port.available() > 0) {
    let sensorVal = port.readUntil("\n");
     if (sensorVal) {
    // Remove hidden \r and \n characters
    sensorVal = sensorVal.trim().split(","); 
       
       pot = Number(sensorVal[1].trim());
       pot2 = Number(sensorVal[2].trim());
       pot3 = Number(sensorVal[3].trim());
     // print("the pot values are:" + pot +" ,"+ pot2 +" ," + pot3);


    //----if button is pressed   
    if (sensorVal[0] === "0") {
      clearStars();
    bigBang();
    newStart();
  
   
    
    }  
   }
  }
  //---------star colors mapped to pot
 
  let r1= map(pot, 0, 1023, 0, 255);
  let g1= map(pot2, 0, 1023, 0, 255);
  let b1= map(pot3, 0, 1023, 0, 255);
   
  //----- call the drawStars and drawHands fxn's ---------------
  drawStar();
  drawHands(r1,g1,b1);
 
}
// click to open a serial port
function mousePressed() {
  if (!port.opened()) {
    port.open(9600); // Match this baud rate to Serial.begin() in Arduino
  }
}

async function keyPressed() {
  
 if(key === "k"){
   clearStars();
    bigBang();
   await newStart();
  
 }
}


function clearStars(){
  return stars = [];
}
function bigBang(){
     
  let num = 500;
  
  for (let i=0; i<num; i++) {
    let velocity = p5.Vector.random2D().mult(random(5,20));
   
    stars.push(new Star(width/2, height/2,30,velocity.x, velocity.y,r1 = 255, g1= 255, b1=255));
   
  }
}
function newStart(){
  r = floor(random(255));
   g = floor(random(255));
   b = floor(random(255));
}