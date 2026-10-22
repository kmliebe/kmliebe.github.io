class Tree {
  constructor(treeX, treeY, treeZ, treeHeight, treeWidth){
    this.treeX = treeX;
    this.treeY = treeY;
    this.treeZ = treeZ;
    this.treeHeight = treeHeight;
    this.treeWidth = treeWidth;
  }

  show(){
    push();
    stroke(48, 12, 0);
    //make the base of the tree the point where it translates
    let cx = this.treeX - width / 2;
    let cy = this.treeY - height / 2 - this.treeHeight / 2;
    
    translate(cx, cy, this.treeZ);

    ambientMaterial(90, 70, 60);
  
    cylinder(this.treeWidth, this.treeHeight, 24, 16);
 orbitControl(1,0,0);
    pop();
  }
}