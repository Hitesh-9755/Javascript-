
// *****
// *****
// *****
// *****
function Q1(n){
    for(i=0;i<n;i++){
     let row =""
        for(j=0;j<n;j++){
        row +="*"
        }
        console.log(row)
    }
}

// Q1(5)

function Q2(n){
let row =""
    for(i = 1;i<=n*5;i++){
     row+="*"
     if(i%5==0){
        console.log(row)
    row=""
    }

}
}

// Q2(5)



function Q3(n){
for (i=0;i<n;i++){
  let row=""  
    for(j=0;j<n;j++){
     row+="* "
     }
     console.log(row)
}

}


// Q3(5)


function Q4(n){
for (i=0;i<=n;i++){
  let row=""  
    for(j=0;j<i;j++){
     row+="* "
     }
     console.log(row)
}

}


// Q4(5)

// In this cover string pattern number 
// 1
// 12
// 123
// 1234
// 12345
function Q5(n){
for (i=1;i<=n;i++){
  let row=""  
    for(j=1;j<=i;j++){
     row+=j+""
     }
     console.log(row)
}

}

// Q5(5)

// *****
// ****
// ***
// **
// *
function Q6(n){
for (i=1;i<=n;i++){
  let row=""  
    for(j=1;j<=n-(i-1);j++){
     row+="*"
     }
     console.log(row)
}

}

// Q6(5)

// 12345
// 1234
// 123
// 12
// 1

function Q7(n){
for (i=1;i<=n;i++){
  let row=""  
    for(j=1;j<=n-(i-1);j++){
     row+=j+""
     }
     console.log(row)
}

}

// Q7(5)
// =======
// Q8 

function Q8(n){
    let k =1
for (i=1;i<=n;i++){
  let row =""
    for(j=1;j<=n-i;j++){
     row+=" "
     }
     for(j=1;j<=k;j++){
     row+="*"
     }
  k+=2
console.log(row)

    }

}

// Q8(5)



//----optimise solution l------>>>>
function OptimisedQ8(n) {
    for (let i = 1; i <= n; i++) {
        let row = "";
        for (let j = 1; j <= n - i; j++) {
            row += " ";
        }
        for (let k = 1; k <= (2 * i) - 1; k++) {
            row += "*";
        }
        console.log(row);
    }
}

// OptimisedQ8(5)


function ReverseTriangle(n){
let row=" "
let k=2*n-1
let tracki=0
  for (i=0;i<n;i++){
    row=" "
    tracki=i
  for(j=1;j<=k+i;j++){
    // console.log(j)
if(tracki>0){
  row+=" "
  tracki--
}else{
  row+="*"
}
  }
  console.log(row)

  k-=2
  // console.log("K is ",k)
}
}

function BothSideTriangle(n){
  let row =""
  for(let i=1;i<=n*2-1;i++){
    // k-=2
// l-=2 
    row=""
 for (let j=1;j<=2*n;j++){
  if (i<(2*n)/2){
    if(j<=i){
      row+="*"
    }
    else if(j>i &&j<=2*n-i){
      row+=" "
    }
    else{
      row+="*"
    }
  
  }
  else if (i==2*n/2){
 row+="*" 
  // l=n+1  
}
  else {
 if(j<=(2*n-i)){
  row+="*"
 }
 else if(j>(2*n-i) && j<=i){
row+=" "

}
else{
  row+="*"
}

  }
 }
console.log(row)
  }

}

BothSideTriangle(3)
// BothSideTriangle(3)