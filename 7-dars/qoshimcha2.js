let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let arr1=[]
arr.map((item)=>item%2==0 && arr1.push(item**2));
console.log(arr1);
