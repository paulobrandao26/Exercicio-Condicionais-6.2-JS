const num = require("readline-sync");
let nA = num.questionInt("digite um valor:");
let nB = num.questionInt("digite um valor:");
let nC = num.questionInt("digite um valor:");

if (nA + nB > nC) {
 console.log("A Soma de nA + nB é Maior do que nC")
}
else if ( nA + nB < nC ){
   console.log("A Soma de nA + nB é Menor do que nC")
}
else{
    console.log("A Soma de nA + nB é Igual a nC")
}