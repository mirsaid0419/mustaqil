const numbers = [12, 45, 67, 23, 89, 5];
let a = numbers[0];
numbers.forEach((x) => x > a && (a = x));
// let a=Math.max(...numbers) //yana bir usuli
console.log(a);
