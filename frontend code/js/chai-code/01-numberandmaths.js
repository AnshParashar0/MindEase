const score = 100.0;
console.log(score);

const score1 = new Number(100.56747); //if we want to specifically create  certain type of object
console.log(score1);

console.log(typeof score); //number
console.log(typeof score1); //object

console.log(score1.toString().length); //9
console.log(score1.toFixed(3)); //100.567
console.log(score1.toPrecision(4)); //100.6

const hundreds = 1000000;
console.log(hundreds.toLocaleString('en-IN')); //10,00,000
