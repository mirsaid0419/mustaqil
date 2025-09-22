let a = Math.random() * 10;
let c = 1;
while (true) {
  let b = +prompt("Son kiriting");
  
  if (c == 3) {
    alert("Daaaaang")
    break;
  }
  if (a == b) {
    alert("topding");
  } else {
    alert("yana son kiriting");
  }
  c++;
}
