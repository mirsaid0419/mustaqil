function sumNumbersDivision(num){
    return num % (num%10+Math.floor(num/10))==0 ? num:"bunday son emas"
}; 
console.log(sumNumbersDivision(20));
