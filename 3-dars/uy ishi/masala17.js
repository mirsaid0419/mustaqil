let a = 1;
let b = 2;
let c = 3;
for (let i of [a, b, c]) {
  for (let e of [a, b, c]) {
    for (let y of [a, b, c]) {
      let arr = "";
      arr += i;
      arr += e;
      arr += y;
      console.log(arr);
    }
  }
}
