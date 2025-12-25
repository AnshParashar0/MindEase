const canvas = document.querySelector('#canvas');
const c = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

 function randomColor(){
    // Beautiful, eye-soothing color palette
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
 

 

 // constructor

 function Circle(x,y,dx,dy,radius) {
    this.x = x; // need it to assign its  own value to itSelf 
    this.y = y;
    this.radius = radius;
    this.dx = dx;
    this.dy = dy;

    this.draw = function() {
        c.beginPath();
        c.arc( this.x, this.y , this.radius, 0, Math.PI * 2, false );
        c.strokeStyle = randomColor();
        c.stroke();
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

        this.draw(); // insert function inside function so dint nedd to cal  both of them seperately
    }
 }

 var circleArray = [];
 // definig properties of  circles  and storing them in array so it accesibel when nedded
 for( var i=0;i<50;i++) {
     var radius = 50; // define before use
     var x = radius + Math.random() * (canvas.width - 2 * radius);
     var dx = (Math.random() - 0.5) * 2;  // randomise the velocity 
     var y = radius + Math.random() * (canvas.height - 2 * radius);
     var dy = (Math.random() - 0.5) * 2;

     circleArray.push(new Circle(x,y,dx,dy,radius));
 }
 
 

 


function jaadu(){
    requestAnimationFrame(jaadu);

    c.clearRect(0, 0, canvas.width, canvas.height);
    for( var i=0; i<circleArray.length; i++ ) {
        circleArray[i].update(); // calling stored data of array and apling  functions on it
    }

    
}
jaadu(); // you need to call the animate function to work

// first try to make one cirlce funtionable annd then only try to make more no  of circles

// then for sclabilty convert your parts  of code into function so it is  acessibel esilyand multiple times

// for same  of type of multiple objects try to use  of arrayy