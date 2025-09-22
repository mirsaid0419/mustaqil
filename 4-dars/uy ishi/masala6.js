const timeConvert = function (hour) {
  return `${hour * 60} minut, ${hour * 3600} sekund`;
};

console.log(timeConvert(2));