let home = {
  expense: 500,
  atharv: 1000,
  naman: 200,
}
console.log(typeof home); //object
let str = JSON.stringify(home);
console.log(typeof str); //string
console.log(str); // coverts into string format i.e {"expense":500,"atharv":1000,"naman":200}

let newProduct = JSON.parse(str);
console.log(typeof newProduct); // object
console.log(newProduct); //  converts back into object format i.e { expense: 500, atharv: 1000, naman: 200 }