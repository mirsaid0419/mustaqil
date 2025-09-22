let sum = 0;
let a = 1;
let d = 0;
let b = true;
for (let i = 0; i <= 10; i++) {
  if (b) {
    console.log(sum);
    // console.log(sum + a);
  } else {
    console.log(sum + a);
    d = sum;
    a = a + sum;
    sum = d;
  }
}
