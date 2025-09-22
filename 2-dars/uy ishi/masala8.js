let amal="/"
let a=23
let b=34
if(b==0){
    console.log("Xato: nolga bo‘lish mumkin emas");
}else{
    switch (amal) {
        case "+":
            console.log(a+b);
            break;
        case "-":
            console.log(a-b);
            break;
        case "*":
            console.log(a*b);
            break;
        case "/":
            console.log((a/b).toFixed(2));
            break;
        default:
            console.log("Bunday amal yo‘q");
            break;
    }
}