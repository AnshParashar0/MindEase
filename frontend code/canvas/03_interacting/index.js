const canvas = document.querySelector('#canvas');
const c = canvas.getContext('2d');

// Initial canvas setup
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


 
 var mouse = {
  x: undefined,
  y: undefined
 }
 var maxRadius = 20;

 var colorArray = [
  '#2C3E50', // Dark slate blue
  '#34495E', // Wet asphalt
  '#8E44AD', // Dark purple
  '#2980B9', // Dark blue
  '#27AE60'  // Dark green
 ];



 window.addEventListener('mousemove',function(event)  {
  mouse.x = event.x;
  mouse.y = event.y;
  
 })
 window.addEventListener('resize', function(){
    canvas.width = window.innerWidth ;
    canvas.height = window.innerHeight;
    init();
    
} )

 // constructor

 function Circle(x,y,dx,dy,radius) {
    this.x = x; // need it to assign its  own value to itSelf 
    this.y = y;
    this.radius = radius;
    this.dx = dx;
    this.dy = dy;
    this.color =  colorArray[Math.floor(Math.random() * colorArray.length)];
    
    this.minRadius = radius;

    this.draw = function() {
      
        c.beginPath();
        c.arc( this.x, this.y , this.radius, 0, Math.PI * 2, false );
        c.fillStyle = this.color;
        
        c.fill();
        
    }


    this.update = function() {
        if ( ((this.x + this.radius) > canvas.width) || ((this.x - this.radius) < 0) ) {
        this.dx = -this.dx;
    }
        if ( ((this.y + this.radius) > canvas.height) || ((this.y - this.radius) < 0) ) {
        this.dy = -this.dy;
    }
        this.x += this.dx; // moves the circle by 1px in  x axis
        this.y += this.dy;

        if((mouse.x-this.x)<20  && (mouse.x-this.x)> -20
             && 
          (mouse.y-this.y)<20  && (mouse.y-this.y)> -20) {
            if(this.radius < maxRadius){
              this.radius +=3;
            }
        // this.radius +=1  
      }
       else if ( this.radius > this.minRadius ) {
        this.radius -= 0.5;
       }
        


        this.draw(); // insert function inside function so dont nedd to call  both of them seperately



    }


 }



 var circleArray = [];
 function init() {
     circleArray = [];
    // definig properties of  circles  and storing them in array so it accesibel when nedded
    for( var i=0;i<10000;i++) {
        var radius = 1; // define before use
        var x = radius + Math.random() * (canvas.width - 2 * radius);
        var dx = (Math.random() - 0.5) * 2;  // randomise the velocity 
        var y = radius + Math.random() * (canvas.height - 2 * radius);
        var dy = (Math.random() - 0.5) * 2;
   
        circleArray.push(new Circle(x,y,dx,dy,radius));
    }
 }
 

 


function jaadu(){
    requestAnimationFrame(jaadu);

    c.clearRect(0, 0, canvas.width, canvas.height);
    for( var i=0; i<circleArray.length; i++ ) {
        circleArray[i].update(); // calling stored data of array and apling  functions on it
    }

    
}
// Initialize circles and start animation
init();
jaadu();