let car = {
  brand: "Chevrolet",
  model: "Cabolt",
  year: 2022,
  getAge() {
    let now = new Date();
    console.log(now.getFullYear() - this.year);
  },
};
car.getAge();
