// object can containn other objects(nested objects), arrays, functions(methods) inside them 
let game = {
    player: "virat",
    runs: 100,
    balls: 58,
    displayStats: function() { // method
        console.log(`Player ${this.player} scores ${this.runs}runs in ${this.balls} Balls`);
    },
  }
  console.log(game.displayStats());

  // autoboxing ( it  is automation to convert primitive to object then perform operations on it) exxample

  console.log("hello".toUpperCase());     // here string is primitive but we are using method of object on it so js engine converts it to object then perform operation on it and then again convert it to primitive

  // which results in "HELLO"