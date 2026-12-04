let col2 = "#7692FF";
let col1 = "#B0CDE6";
let col3 = "#F2F2F2";

function setup() 
{
  createCanvas(500, 500);
}



function draw() 
{
  background(200);

  from = color(col1);
  to = color(col2);
  noStroke();
  res = 100;

  for(let i = 0; i < res; i+=1)
  {
    col = lerpColor(from, to, i * 1/res);
    fill(col);
    square(0, i * windowHeight/res, windowWidth);
  }

  for(let j = 0; j < 15; j+=1 )
  {
    for(let i = 0; i < 15; i++)
    {
     fill(col3);
      circle(i*35,j*35,8);
      noStroke();
    }
  }

fill("#CBEAFF");
stroke("#FFFFFF");
rect(175, 55, 150, 165);

line(250, 55, 250, 220);
line(175, 137, 325, 137);
fill("#EAF4FF");
noStroke();
rect(165, 220, 170, 10);


fill("#294C75");
rect(40, 315, 25, 140);
  
fill("#315A8A");
rect(50, 365, 300, 85);
  
fill("#EAF4FF");
rect(50, 335, 300, 55);


fill("#7692FF");
rect(135, 350, 215, 80);


fill("#648DE5");
rect(135, 405, 215, 25);


fill("#DCEEFF");
rect(70, 345, 90, 35);



fill("#315A8A");
rect(380, 370, 70, 80);


fill("#648DE5");
rect(388, 380, 54, 25);


fill("white");
circle(415, 392, 5);



fill("#294C75");
rect(412, 320, 7, 50);

rect(400, 365, 30, 5);

fill("#A9D6FF");
triangle(390, 325, 440, 325, 415, 290);
}