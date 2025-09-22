let a = [1, 2, 3, 2, 4, 1, 5, 5, 5, 3,3,3,3,3,3];
// a=[... new Set(a)]
let b = [];
for (let i = 0; i < a.length; i++) {
  if (b.includes(a[i])) {
    a.splice(i--, 1);
  } else {
    b.push(a[i]);
  }
}
console.log(a);
