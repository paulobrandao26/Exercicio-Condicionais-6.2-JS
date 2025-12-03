const leia = require("readline-sync")
let nome =leia.question("Nome do colaborador:")
let codigoCargo =leia.questionInt("Codigo do Cargo:")
let salario =leia.questionFloat("Salário:")

switch(codigoCargo ){
    case 1:
    s = salario + ((10/100) * salario)
    console.log(`nome do colaborador: ${nome}`) 
    console.log("cargo: GERENTE")
    console.log(`Salario: R$${s}`)
    break;

    case 2:
    r = salario + ((7/100) * salario)
    console.log(`nome do colaborador: ${nome}`) 
    console.log("cargo: VENDEDOR")
    console.log(`Salario: R$${r}`)
    break;

    case 3:
    t = salario + ((9/100) * salario)
    console.log(`nome do colaborador: ${nome}`) 
    console.log("cargo: SUPERVISOR")
    console.log(`Salario: R$${t}`)
    break;

    case 4:
    h = salario + ((6/100) * salario)
    console.log(`nome do colaborador: ${nome}`) 
    console.log("cargo: MOTORISTA")
    console.log(`Salario: R$${h}`)
    break;

    case 5:
    k = salario + ((5/100) * salario)
    console.log(`nome do colaborador: ${nome}`) 
    console.log("cargo: ESTOQUISTA")
    console.log(`Salario: R$${k}`)
    break;

    case 6:
    u = salario + ((8/100) * salario)
    console.log(`nome do colaborador: ${nome}`) 
    console.log("cargo: Técnico de TI")
    console.log(`Salario: R$${u}`)
    break;

}