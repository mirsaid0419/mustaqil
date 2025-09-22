const checkPassword = function (pw) {
  return pw.length >= 8 ? "Yaxshi" : "Zaif";
};
console.log(checkPassword(String(123456789)));
