const digitProduct = function (number) {
  let sumDigits = 1;
  while (number) {
    sumDigits *= number % 10;
    number = Math.floor(number / 10);
  }
  return sumDigits;
};

let number = 234;
console.log(digitProduct(number));
