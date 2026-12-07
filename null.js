// Intentionaly clearing a variable 
let user = { name : "Hitesh"}
user = null //user loggoed out , clearing the reference 


// Indicating no result 

function findUser(id){
    return null; 
}


// FAmous typeof bug 
console.log(typeof null );// "object -> this is biggest mistake in javascript "


