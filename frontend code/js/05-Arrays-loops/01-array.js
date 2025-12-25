// array can holde any Value , including Array itself

// let arr = [1, 2, 3, 4, 5,6,7,8,9];
// arr.splice(2, 3); // remove 3 elements starting from index2
// console.log(arr); // [1, 2, 6, 7, 8, 9]

let arr2 = ['Banana', 'Orange', 'Apple', 'Mango'];
console.log(arr2);
arr2.sort(); // sort the array alphabetically
console.log(arr2);

//arrays are same like objects in reference type
// destructuring also works in array i.e

let [a, b] = arr2;
console.log(a, b); // Banana Orange

// we can also use rest operator in array destructuring
let [c, ...d] = arr2;
console.log(d + "" + c); // Orange,Apple,Mango Banana  