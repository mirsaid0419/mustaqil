let a = 1234678;
do {
  if (a % 10 == 5) {
    console.log("5 raqami bor");
    break;
  } else if (Math.floor(a / 10) == 0) {
    console.log("5 raqami yo'q");
  }
  a = Math.floor(a / 10);
} while (a);
