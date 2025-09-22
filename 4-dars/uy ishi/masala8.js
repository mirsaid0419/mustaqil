const polindrome = (str) => {
  let revers = "";
  for (let i = str.length - 1; i >= 0; i--) {
    revers += str[i];
  }
  return revers == str ? "polindrom" : "polindrom emas";
};

console.log(polindrome(String(123)));
