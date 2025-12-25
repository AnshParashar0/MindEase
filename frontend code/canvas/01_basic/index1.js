let canvas = document.querySelector('canvas');

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

var c = canvas.getContext('2d');


// rectangle
c.fillStyle = 'blue';
c.fillRect(100,200,100,200);// rect is easy
c.fillRect(300,300,400,100);
c.fillStyle = 'red'; // by this we can give styling to different rectangles
c.fillRect(500,450,50,100);
c.fillStyle = 'orange';
c.fillRect(100,500,100,100);

// line
c.beginPath(); // need to initialize the path of line
c.moveTo(600,100); //   starting of line
c.lineTo(100,0);
c.lineTo(900,500);

c.strokeStyle = 'red'; // used to  give style to line

c.stroke(); // to make  visible we need it



// arc/Circle
c.beginPath();
c.arc( 200,100,40,0,Math.PI*2,false); // math.pi only gives half circle for  full mutiply it by 2
c.stroke();
// to increase the mo. of  circles we nned to use for loop
// but also  if we need to do  some  change in c.arc because wee nned to genraatee random  circle so we need it

let color = getRandomColor();
for(var i=0;i<179;i++) {
let x = Math.random()*window.innerWidth;
let y = Math.random()*window.innerHeight;

c.beginPath();
c.arc( x,y,40,0,Math.PI*2,false);
c.strokeStyle = getRandomColor(); 
c.stroke(); 
  // stoke is  function used for circumfrence if  you want inside of circle you nedd to use c.fill()
}

function getRandomColor() {
  // Beautiful, eye-soothing color palette with hex values
  const colors = [
    '#FF6B6B', // Coral red
    '#4ECDC4', // Turquoise  
    '#45B7D1', // Sky blue
    '#96CEB4', // Mint green
    '#FFEAA7', // Soft yellow
    '#DDA0DD', // Plum
    '#98D8C8', // Seafoam
    '#F7DC6F', // Light gold
    '#BB8FCE', // Lavender
    '#85C1E9', // Light blue
    '#F8C471', // Peach
    '#82E0AA', // Light green
    '#F1948A', // Salmon
    '#85C1E9', // Powder blue
    '#D7BDE2'  // Light purple
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

