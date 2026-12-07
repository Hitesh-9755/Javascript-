// 1 Declared but not assigned 
let x;
console.log(x) //undefined


// 2 missing function parameter
function greet(name){
console.log(name);
}
console.log(greet()) //undefined

// 3 missing return statement
function noreturn(){}
console.log(noreturn()) //undefined

// 4 missing array element
let arr =[1,2,3,4,5]
console.log(arr[10]) //undefined

// 5 missing object property
let obj ={
name:"Hitesh",
age:23
}
console.log(obj.gender) //undefined     

//Don’t explicitly assign undefined to variables. Use null instead to indicate “intentionally empty.”