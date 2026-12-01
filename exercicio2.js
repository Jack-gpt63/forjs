// Exercício 6

// let etanol = Number(prompt("Qual é o preço do etanol?"))
// let gasolina = Number(prompt("Qual é o preço da gasolina?"))

// let relacao = etanol / gasolina

// if (relacao < 0.7) {
//     console.log("É mais vantajoso abastecer com etanol.")
// } else {
//     console.log("É mais vantajoso abastecer com gasolina.")
// }
// console.log(`Diferença percentual: ${(relacao * 100).toFixed(2)}%`)

// Exercício 7

// let valorCompra = Number(prompt("Qual é o valor da compra?"))
// let kiloPacote = Number(prompt("Qual é o peso do pacote? (em kg)"))

// if (valorCompra > 250) {
//     console.log("O frete é grátis.")
// } else if (kiloPacote <= 1) {
//     console.log("O frete é de R$ 15,00.")
// } else if (kiloPacote <= 5) {
//     console.log("O frete é de R$ 25,00.")
// } else {
//     let frete = 25 + ((kiloPacote - 5) * 4)
//     console.log(`O frete é de R$ ${frete.toFixed(2)}.`) 
// }

// Exercício 8

// let bilheteCinema = 40
// let idade = Number(prompt("Qual é a sua idade?"))
// let estudante = prompt("Você é estudante? (sim/não)")
// let diaSemana = prompt("Qual é o dia da semana?")

// if (idade < 12 || idade >= 60) {
//     console.log("Você tem diireito a meia.") 
//     console.log(`O valor do bilhete é R$ ${(bilheteCinema / 2).toFixed(2)}.`)
// } else if (estudante.toLowerCase() === "sim") {
//     console.log("Você tem direito a meia.")
//     console.log(`O valor do bilhete é R$ ${(bilheteCinema / 2).toFixed(2)}.`)
// } else if (diaSemana.toLowerCase() === "terça-feira") {
//     console.log("Todos têm direito a meia na terça-feira.")
//     console.log(`O valor do bilhete é R$ ${(bilheteCinema / 2).toFixed(2)}.`)
// } else {
//     console.log(`O valor do bilhete é R$ ${bilheteCinema.toFixed(2)}.`)
// }

// exercício 9

// let data = new Date().getHours()

// if (isNaN(data)) {
//     console.log("Digite um horário válido.")
// } else if (data >= 6 && data < 12) {
//     console.log("Bom dia!")
// } else if (data >= 12 && data < 18) {
//     console.log("Boa tarde!")
// } else if (data >= 18 && data < 24) {
//     console.log("Boa noite!")
// } else {
//     console.log("Boa madrugada!")
// }
// console.log(`Horário atual: ${data}h`)

//exercício 10

let salario = Number(prompt("Qual é o seu salário?"))
let valorParcela = Number(prompt("Qual é o valor da parcela?"))

if (valorParcela <= salario * 0.3) {
    console.log("O empréstimo pode ser aprovado.")
} else {
    console.log("O empréstimo foi negado.")
    salario = salario * 0.3
    console.log(`O valor máximo da parcela deve ser R$ ${salario.toFixed(2)}.`) 
}
