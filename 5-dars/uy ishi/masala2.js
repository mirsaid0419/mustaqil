let calculator = {
  add: (a, b) => console.log(a + b),
  sub: (a, b) => console.log(a - b),
  mul: (a, b) => console.log(a * b),
  div: (a, b) => console.log((a / b).toFixed(2)),
};
calculator.div(3, 6);
