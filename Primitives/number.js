// JavaScript has only one number type for both integers and decimals. All numbers are stored as 64-bit floating-point (a standard way computers store decimals).
let integer =23;
let decimal =3.14;
let negative = -10;
let scientific =2.5e6
console.log(scientific)


// special number value 
console.log("====special number =====")
console.log(1/0) // infinite 
console.log(-1/0) // - infinite 
console.log("Hello"*2) //Nan 


// decimal number cannot be represented in the form of binary number so in js mistake happens 
console.log("Descimal mistakes ==========>")
let price = 0.1+0.2
console.log(price)
price=0.23+0.2
console.log(price)
//0.30000000000000004
//0.43000000000000005


//Intl.NumberFormat is built into JavaScript. No external libraries needed! It handles currency symbols, decimal separators, and locale-specific formatting automatically.



//------->>>>>Safe Integer Range
9007199254740991
9007199254740991

// what is the range of number ?
 9007199254740991 
 9007199254740991


 //BigInt-> BigInt (ES2020) represents integers larger than
/**
 // Add 'n' suffix to create a BigInt
let big = 9007199254740993n;
let alsoBig = BigInt("9007199254740993");

console.log(big + 1n);  // 9007199254740994n (correct!) 
 */



//=======BigInt Rules==========
// Cannot mix BigInt and Number
let big = 10n;
let regular = 5;
// console.log(big + regular);  // TypeError!

// Must convert explicitly
console.log(big + BigInt(regular));  // 15n
console.log(Number(big) + regular);  // 15