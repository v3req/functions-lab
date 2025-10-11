function signCheck(n1, n2, n3){
    function negCounter() {
    let totalNegativeNumbers = 0;

        if(n1 < 0){
            totalNegativeNumbers++
        } 

        if(n2 < 0){
            totalNegativeNumbers++
        } 

        if(n3 < 0){
            totalNegativeNumbers++
        } 
        return totalNegativeNumbers;
    }

    function negSignCountCheck(){
        if(negCounter() === 1 || negCounter() === 3){
            return `Negative`;
        } else {
            return `Positive`;  
        }
    }
    console.log(negSignCountCheck());

}signCheck(-6,
-12,
 14
)