
// Let's explore one by one 

// String 
// three ways to create strings
let single ='hello'; //single 
let double ="hello"  // double 
let backtick =`Hello world ` //template literals (ES6) --> this is multiline string 
backtrack=`
1.step one to know 
2.step two to know 
3.step three to know `

// Lets practise 
let name ="Hitesh";
let age =23;

//string interpolation -embed expression 
let greeting =`Hello ${name} ! you are ${age} year old `
console.log(greeting)
// multi-line string 
let multiLine =`

1. this is 
2. multiline `

console.log(typeof multiLine)// string 

// String are immutable 
// you not change the string character only storing also so using and methods se canadd new  string 
let str ="Hitesh"
console.log(str)
str = "Ri"+str.slice(2)
console.log(str)

//String methods like toUpperCase(), slice(), replace() always return new strings. They never modify the original.


