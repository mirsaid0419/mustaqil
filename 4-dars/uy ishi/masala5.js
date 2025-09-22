const season = (month) => {
  if ([1, 2, 12].includes(month)) {
    // month==12||(month>0&&month<3) bu kabi ham shart bersa bo'lar edi
    return "Qish";
  } else if ([3, 4, 5].includes(month)) {
    return "Baxor";
  } else if ([6, 7, 8].includes(month)) {
    return "Yoz";
  } else if ([9, 10, 11].includes(month)) {
    return "Kuz";
  } else {
    return "Oy raqamini to'g'ri kirgizing";
  }
};

console.log(season(1));
