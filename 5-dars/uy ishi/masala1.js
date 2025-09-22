let user = {
  name: "Ali",
  age: 20,
  isStudent: true,
  getInfo: function () {
    //bu yerda stringni return qilvorsa ham bo'laverar edi
    console.log(`${this.name} ${this.age} yoshda. Talaba: ${this.isStudent}`);
  }
};
user.getInfo()