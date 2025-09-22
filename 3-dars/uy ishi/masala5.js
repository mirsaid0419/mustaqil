function tub(d) {
  let a = d;
  let i = 2;
  while (i < Math.floor(a / 2)) {
    if (a % i == 0) {
      return alert("tub son emas");
    }
    i++;
  }
  return alert("tub son");
}
let d = +prompt("0 dan katta son kiriting");
tub(d);
