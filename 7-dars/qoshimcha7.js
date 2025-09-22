function rang(a, b) {
  return (a + b) % 2 == 0 ? "oq" : "qora";
}
let boyi = "abcdefgh";
alert(
  rang(boyi.indexOf(prompt("harfni kiriting") + 1, +prompt("raqamni kiritng")))
);
