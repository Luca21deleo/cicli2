let sommaD = 0
let numeroD = 0
for(let i = 1; i <= 20; i++){
    if(i % 2 == 0){
        console.log(i);
        
    }else{ sommaD += i;
        numeroD++;
        
    }
}
let media = sommaD / numeroD;
console.log(`La media dei numeri dispari è ${media}`);



