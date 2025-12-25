function sum(a, b) {
  return a + b;
}
// when defining it  is  parmeters  i.e. a, b
// when calling it  is  arguments i.e. 2, 3

console.log(sum(2, 3)); // Output: 5
console.log(sum(10, 20)); // Output: 30
console.log(sum(-5, 5)); // Output: 0
console.log(sum(0, 0)); // Output: 0
console.log(sum(1.5, 2.5)); // Output: 4



function greeting(name = 'pyare'){
  console.log(`namaste, ${name} uncle ji`);
}
console.log(greeting('ram'));
console.log(greeting('shyam'));
console.log(greeting()); // uses default parameter 'pyare'