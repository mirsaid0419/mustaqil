let a = 564373;
let b = a % 10;
do {
  if (a % 10 > b) {
    b = a % 10;
  }
  a = Math.floor(a / 10);
} while (a);
console.log(b);
