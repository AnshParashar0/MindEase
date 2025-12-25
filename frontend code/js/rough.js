// const arr = [1,2,3];
// arr[10] = 90;
// console.log(arr);
// console.log(arr.length);
// console.log(arr[6]);

// let a = { value: 1 };
// let b = a;
// b.value = 2;
// console.log(a.value); // 2

const values = [false, 0, '', null, undefined, NaN, '0', [], {}];
values.forEach(val => {
  if (val) {
    console.log(`Truthy: ${JSON.stringify(val)}`);
  } else {
    console.log(`Falsy: ${JSON.stringify(val)}`);
  }
});
// output is
// Falsy: false
// Falsy: 0
// Falsy: ""
// Falsy: null
// Falsy: undefined
// Falsy: null
// Truthy: "0"
// Truthy: []
// Truthy: {}