//groups multiple values together in key-value pairs
// use .operator to access values
// use {} to create an object


// we can add  score to our  " bat ball stump  game"

// bracket notation is used when the key has spaces or special characters like - or starts with a number ex. product["product-name"]

// dlt  values using 'delete' keyword
let game = {
    player: "virat",
    runs: 100,
    balls: 58,
    fours: 8,
    sixes: 6,
    'world-cup': 2011,
};
console.log(game);
console.log(game.player);
console.log(game.runs);
console.log(game['world-cup']);

game.runs = 120; // update
console.log(game.runs);

delete game.player; // delete
console.log(game .player);