const sumOddEven = (number) => {
  let sumEvenNumbers = 0;
  let sumOddNumbers = 0;
  while (number) {
    number % 2 ? (sumOddNumbers += number--) : (sumEvenNumbers += number--);
  }
  return `Juft: ${sumEvenNumbers}, Toq: ${sumOddNumbers}`;
};

console.log(sumOddEven(6));
