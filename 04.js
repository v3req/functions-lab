function orders(product, qty){
    let singlePrice = 0;
    let finalPrice = 0;

    if(product === 'coffee'){
        singlePrice = 1.5;
    } else if(product === 'water'){
        singlePrice = 1;
    } else if(product === 'coke'){
        singlePrice = 1.4;
    } else if(product === 'snacks'){
        singlePrice = 2;
    }

    finalPrice = singlePrice * qty;
    
    console.log(finalPrice.toFixed(2));
    
}