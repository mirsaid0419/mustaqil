let a=567
let sum=0
while(a){
    sum+=a%10
    a=Math.floor(a/10)
}
console.log(sum);
