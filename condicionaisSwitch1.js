const leia = require("readline-sync")

let codigo = leia.questionInt("Codigo do Produto ( entre 1 a 6):")
let quantidade = leia.questionInt(" Digite a quantidade comprada:")



switch(codigo){
    case 1:
    r = 10 * quantidade
    console.log("Produto: Cachorro Quente")
    console.log(`Valor total é: R$${r}`)
    break;

    case 2:
    r = 15 * quantidade
    console.log("Produto: X-Salada")
    console.log(`Valor total é: R$${r}`)
    break;

    case 3:
    r = 18 * quantidade
    console.log("Produto: X-Bacon")
    console.log(`Valor total é: R$${r}`)
    break;

    case 4:
    r = 12 * quantidade
    console.log("Produto: Bauru")
    console.log(`Valor total é: R$${r}`)
    break;

    case 5:
    r = 8 * quantidade
    console.log("Produto: Refrigerante")
    console.log(`Valor total é: R$${r}`)
    break;

    case 6:
    r = 13 * quantidade
    console.log("Produto: Suco de laranja")
    console.log(`Valor total é: R$${r}`)
    break;

}

