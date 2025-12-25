// functions can be defined assigned to variables

// let add = function (a, b) {
//   return a + b;
// };
// console.log(add(2, 3)); // 5
// let sum = add;
// console.log(sum(2, 3)); // 5




// func can be passed as args(sumofTwo) to other funcs


let sum  = function (a, b) {
  return a + b;
};
//add ((4+5) + 3) add we  have func of adding  two nu. only but we need to add 3 nums
 let  sumofThree = function (a, b, c, sumofTwo) {
  let sum1 = sumofTwo(a, b);
  return sumofTwo(sum1, c);
} 
console.log(sumofThree(4, 5, 3, sum)); // 12

