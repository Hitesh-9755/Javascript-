let id1=Symbol("id");
console.log(id1)
let id2=Symbol("id2")
console.log("id")
console.log(id1===id2);
console.log(id1.description)// "id" (the descrption )

let newId= Symbol("id");
const user = {name: "Hitesh" , [newId]:231334 , [newId]:231324 }
console.log(user.name);    // "Alice"
console.log(user[newId]);     // 12345
