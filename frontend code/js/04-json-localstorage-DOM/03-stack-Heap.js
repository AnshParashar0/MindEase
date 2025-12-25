//stack Memory
let ghar = 'India'; // primitive value stored in stack memory
console.log(ghar); //India
let ghar1 = ghar; // value of ghar copied to ghar1
ghar1 = 'USA'; // changing ghar1 does not change ghar
console.log(ghar); //India

// in stack memory, primitive values are stored directly in the variables
// in heap memory, objects are stored and variables hold a reference to the object
// so in heap memory, two variables can point to the same object
//but in stack memory, two variables hold different values


// heap Memory
let home = {
  location : 'India',
  rooms : 20,
  booked : 10,

};
 let home2 = home; // both home2 and home point to same object in heap memory
 home2.booked = 15; // so if we change home2, home also changes
  console.log(home.booked); //15