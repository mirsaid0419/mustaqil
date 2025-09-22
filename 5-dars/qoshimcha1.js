let user = {
  ism: "Sattor",
  yosh: 23,
  fakultet: "NMKT",
  kurs: 4,
  controlBal: 90,
  baholar: { kimyo: 5, biologiya: 3, matematika: 4, tarix: 2 },
  grant: function (ball) {
    return ball >= 90 ? true : false;
  },
  maxBall: function () {
    return Object.values(this.baholar).sort().at(-1);
  },
  midlBall: function () {
    let sum = 0;
    Object.values(this.baholar).forEach((value) => {
      sum += value;
    });
    return Math.floor(sum/Object.values(this.baholar).length);
  },
};
console.log(user.midlBall());
