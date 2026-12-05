   // Hand Pose Drawing with Variable Stroke Width  
// https://thecodingtrain.com/tracks/ml5js-beginners-guide/ml5/hand-pose

//drawing

let handPose;
let hands = [];
let connections;
let painting;
let px = 0;
let py = 0;
let sw = 8;
//color set in sketch.js
//  function setup() in sketch.js


function gotHands(results) {
  hands = results;
}


function drawHands(r1,g1,b1) {
//r1,g1,b1 set in sketch.js
//--------------draw the lime green skeleton hands
 /* for (let i = 0; i<hands.length; i++){
    let hand = hands[i]
  
     for(let j =0; j <hand.keypoints.length; j++){
      let keypoint = hand.keypoints[j];
 
    //draw hands' connections  
    for (const [startIndex, endIndex] of connections) {
      const start = hand.keypoints[startIndex];
      const end = hand.keypoints[endIndex];

  stroke(0, 255, 0, 50); //lime green and opaque
  strokeWeight(10);
  line(start.x, start.y, end.x, end.y);
}
    //draw joints
    fill(0,255,0, 50);//lime green and opaque
    noStroke();
  circle(keypoint.x, keypoint.y, 6);
  
  }
  }*/

//---------------detect left and right
  if (hands.length > 0) {
    let rightHand, leftHand;

    // Separate detected hands into left and right
    for (let hand of hands) {
      if (hand.handedness == 'Right') {
        let index = hand.index_finger_tip;
        let thumb = hand.thumb_tip;
        rightHand = { index, thumb };
      }
      if (hand.handedness == 'Left') {
        let index = hand.index_finger_tip;
        let thumb = hand.thumb_tip;
        leftHand = { index, thumb };
      }
    }

    // Adjust stroke width based on left-hand pinch distance
    if (leftHand) {
      let { index, thumb } = leftHand;
      let x = (index.x + thumb.x) * 0.5;
      let y = (index.y + thumb.y) * 0.5;
      sw = dist(index.x, index.y, thumb.x, thumb.y)/2;
  //draw the pink circle
    push();
      noFill();
      stroke("pink");
      strokeWeight(3);
      circle(x,y,sw/2);
     pop(); 
    }

    // Draw with right-hand pinch
    if (rightHand) {
      let { index, thumb } = rightHand;
      let x = (index.x + thumb.x) * 0.5;
      let y = (index.y + thumb.y) * 0.5;
      
      let d = dist(index.x, index.y, thumb.x, thumb.y);
      if (d < 20) {
//draw the pink paintbrush
     push();
      noFill();
      stroke("pink");
      strokeWeight(5);
      line(thumb.x,thumb.y,x+50, y-50);
    pop(); 

//---draw the stars        
  
        
  stars.push(new Star(x, y,sw, 0, 0, r1, g1, b1));
      }

      //------------------------------
      px = x;
      py = y;
    }
    
  }

  // Overlay painting on top of the video
  image(painting, 0, 0);
    
}