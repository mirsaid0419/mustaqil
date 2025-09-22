const reverseNumber = (number) => {
  let reversSum = 0;
  while (number) {
    reversSum *= 10;
    reversSum += number % 10;
    number = Math.floor(number / 10);
  }
  return reversSum;
};

let number = 0;
console.log(reverseNumber(number));
