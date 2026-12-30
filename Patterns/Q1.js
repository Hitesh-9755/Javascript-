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

Q2(5)