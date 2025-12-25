//De- structuring: extracts properties from objects and binds them to variables
let hotel = {
  location : 'India',
  rooms : 20,
  booked : 10,
  
};

// destructuring
// let checkAvailability = hotel.checkAvailability;
//is same as
let{rooms} = hotel;
console.log(rooms); //20