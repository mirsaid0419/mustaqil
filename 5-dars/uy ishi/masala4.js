let person={
    name:"Dilshod",
    age:25,
    addres:{
        city:"Toshkent",
        street:"Amir Temur"
    }
}
// let person1={...person}
// person1.addres.street="Yuksalish"
// bu holatda addresning manzilini nusxalagani sababli 
// ikki propertiy ularga murojat qilingan vaqtda
// bitta joyga olib boradi va bir xil malumot chiqadi



let person1=structuredClone(person)
person1.addres.street="Yuksalish"
console.log(person1);
console.log(person);
// bu holatda esa ichki obyektning manzilini emas
// o'zini nusxalaydi va boshqa manzilga joylaydi
// va nusxani saqlovchi propertiyga o'sha joyning manzilini saqlaydi