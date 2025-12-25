//Q1. insrt 4  , 7  in start and end  of array [5,6] using array methods
// const arr = [5,6];
// arr.push(7);
// // arr.unshift(4);
// // arr[0] = 4; //it inserets 4 but to  maintain length it removes first element
// arr.splice(0,0,4); //it inserts 4 at index 0 and shifts all elements to right
// console.log(arr); //

//q2. create  a method to return an element at a particiular possiton in an array
// function get_element( array,possition ) {
//   return array[possition - 1];  
// }
// array  = [2,5,7,9,6];
// console.log(get_element(array,3)); //7

// Q3.  create an array copy (it is a copy only remember, not refrence) using slice method
// let arr = [ 3, 5,6 ,7,8,9 ,5, 3,3, 4, 33,3];
// let arr2 = arr.slice(3,9); //it will copy elements from index 3 to 8(because it is eassy to  divide arrays  easily, also no  of  elments = end - start i,e 9-3 = 6 elements)
// console.log( arr2 );

// let  arr = [2,4,5,6,7];
// function arrcopy(arr) {
//   return arr.slice(0,arr.length) ; //  using this  to  copy complete  array
// }
// let arr2 = arrcopy(arr) ;
// console.log( arr2 );
// arr2[0] = null;
// console.log(arr);
// console.log( arr2 );


//Q4. createe a while loop  that exits after counting 5 prime no.