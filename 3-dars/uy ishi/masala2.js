let a=12345
let sum=0
while(a){
    sum*=10
    sum+=a%10
    a=Math.floor(a/10)
}
console.log(sum);
