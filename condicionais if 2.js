const num = require("readline-sync")
let n1 = num.questionInt("digite um numero:");

if (n1 % 2 === 0 && n1 > 0){
  console.log(`O Número ${n1} é par e positivo!`)
}
else if (n1 % 2 != 0 && n1 < 0){
  console.log(`O Número ${n1} é impar e negativo!`)
}
else if (n1 % 2 === 0 && n1 < 0){
  console.log(`O Número ${n1} é par e negativo!`)
}
else if (n1 % 2 != 0 && n1 > 0){
  console.log(`O Número ${n1} é impar e positivo!`)
}