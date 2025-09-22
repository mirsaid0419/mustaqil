let a = 234;
let sum = 1;
do {
  sum *= a % 10;
  a = Math.floor(a / 10);
} while (a);
console.log(sum);
