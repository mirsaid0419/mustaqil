let a = [1, 4, 7, 10, 3, 8];
let b = [];
a.filter((item) => {
  item % 2 == 0 && b.push(item);
});
console.log(b);
