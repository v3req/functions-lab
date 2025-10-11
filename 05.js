function simpleCalculator(n1, n2, operator){
    if(operator === 'multiply'){
       let result = (numOne, numTwo) => numOne * numTwo;
       console.log(result(n1, n2));
    } else if(operator === 'divide'){
       let result = (numOne, numTwo) => numOne / numTwo;
       console.log(result(n1, n2));
    } else if(operator === 'add'){
       let result = (numOne, numTwo) => numOne + numTwo;
       console.log(result(n1, n2));
    } else if(operator === 'substract'){
       let result = (numOne, numTwo) => numOne - numTwo;
       console.log(result(n1, n2));
    }   
}simpleCalculator(5,
5,
'multiply'
)