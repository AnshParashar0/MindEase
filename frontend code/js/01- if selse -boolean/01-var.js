const accountId = 143333
let accountEmail = "ansh@google.com"

/*
it is pereferd  to ue "let"  expect "var"
beccause of  issue in block scope and functionalscope
*/

var accountPassword = "1234"
accountCity = "jaipur"   // nor recomended

// accountId = 23  ,const  can never change

console.log(accountId);
accountEmail = "banke@g.com"
accountPassword = "2222"
accountCity="mumbai"
let accountCountry=""
let accountState;

console.table([ accountId,accountPassword,accountCity,accountEmail,accountCountry,accountState])


