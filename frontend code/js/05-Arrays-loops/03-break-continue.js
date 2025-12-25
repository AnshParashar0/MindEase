let arr = [ 3,6,3,5,78,3567,466585,235,576,368,3547,788,454689,4,68,9,4,5,8,9,7,8,5,4,3,2,1,0];
for ( i = 3 ; i < arr.length ; i++ ) {
  if ( arr[i] === 3547 ) {
    console.log("Found the number at index " + i);
    break;
  } 
}
//these are used to  in searching an element in an array or to stop a loop when a condition is met. 