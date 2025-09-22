const checkPhone = function (num) {
  let cod = "+998";
  for (let i = 0; i < 4; i++) {
    if (cod[i] != num[i]) {
      return "Noto‘g‘ri raqam";
    }
  }
  return "O‘zbekiston raqami";
};
console.log(checkPhone("+998951234567"));
