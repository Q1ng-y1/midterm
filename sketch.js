//the grid
let columSize, rowSize, colum1, colum2, colum3, colum4, colum5, colum6, colum7, row1, row2, row3, row4, row5, row6, row7;

//global variables for ratation
let angle1, angle2, angle3, angle4;

let yPosition, speed, direction, r, g, b;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  angleMode(DEGREES);
  noStroke();

  angle1 = 20;
  angle2 = 0;
  angle3 = 0;
  angle4 = 0;

  columSize = width/8;
  rowSize = height/8;

  colum1 = columSize;
  colum2 = columSize*2;
  colum3 = columSize*3;
  colum4 = columSize*4;
  colum5 = columSize*5;
  colum6 = columSize*6;
  colum7 = columSize*7;

  row1 = rowSize;
  row2 = rowSize*2;
  row3 = rowSize*3;
  row4 = rowSize*4;
  row5 = rowSize*5;
  row6 = rowSize*6;
  row7 = rowSize*7;

  yPosition = height/4;
  speed = 5;
  direction = 1;

  r = random(10,255);
  b = random(10,255);
  g = random(10,255);

}

function draw() {
background(255,100,145,20);

drawDotsBackground();

//para lines
stroke(255);
strokeWeight(2);
for (let i = 0; i < 18; i++) {
  line(colum4 + i*20, 40 + i*20, colum1 + i*20, 350 + i*20);
}

noStroke();

//triangle
fill(94,240,11,50);
triangle(100,0,170,height,width,height);

fill(255,255,255,10);
stroke(240,10,20,10);
strokeWeight(10);
triangle(580,0,10,300,width,500);

//circle that doesn't move
push();
stroke(240,160,20,30);
strokeWeight(40);
let circSize = rowSize*3.8;
translate(colum4,row4);
fill(234,210,62,60);
circle(0,0,circSize);
pop();

push();
noStroke();
let circSize1 = rowSize*1.7;
translate(colum2,row3);
fill(24,210,242,60);
circle(0,0,circSize1);
pop();

angle1 += 1;
angle2 -= 3;
angle3 += 0.5;

drawMovingCircle();

}

//background dots loop
function drawDotsBackground(){

  let columnum = 20;
  let rownum = 20;
  let xSpace = width/columnum;
  let ySpace = height/columnum;
  //let xSpace = random(50,100);
  //let ySpace = random(50,100);

  fill(255,70);
  noStroke();

  for (let colm = 0; colm <= columnum; colm++) {
    for (let row = 0; row <= rownum; row++) {
      let x = colm * xSpace;
      let y = row * ySpace;
      fill(random(200,255),random(255),random(255));
      circle(x, y, 2.5);
    }
  }
}

//moving circle
function drawMovingCircle(){
  
  yPosition += speed*direction;

if (yPosition > height * 0.75) {
  direction = -1;

  r = random(10, 255);
  g = random(10, 255);
  b = random(10, 255);

} else if (yPosition < height * 0.25) {
  direction = 1;

  r = random(10, 255);
  g = random(10, 255);
  b = random(10, 255);

}

noStroke();
fill(r,g,b);
circle(width/2, yPosition, 160);

}