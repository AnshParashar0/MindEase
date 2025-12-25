let board;
const rowCount = 21;
const columnCount = 19;
const tileSize = 32;
const boardWidth = columnCount*tileSize;
const boardHeight = rowCount*tileSize;


//images
let blueGhostImage;
let orangeGhostImage;
let pinkGhostImage;

board = document.querySelector("#board");
var c = board.getcontext('2d')
