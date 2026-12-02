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

// let salario = Number(prompt("Qual é o seu salário?"))
// let valorParcela = Number(prompt("Qual é o valor da parcela?"))

// if (valorParcela <= salario * 0.3) {
//     console.log("O empréstimo pode ser aprovado.")
// } else {
//     console.log("O empréstimo foi negado.")
//     salario = salario * 0.3
//     console.log(`O valor máximo da parcela deve ser R$ ${salario.toFixed(2)}.`) 
// }

// Exercício 11

// const gb = parseFloat(prompt("Quantos GB você usa por mês?"));


// let custoB;
// if (gb <= 5) {
//   custoB = 30.0;
// } else {
//   custoB = 30.0 + (gb - 5) * 3;
// }

// if (gb > 20) {
//   console.log(`O Plano A não serve. Use o Plano B por R$ ${custoB.toFixed(2)}.`);
// } else {
//   const custoA = 55.0;
//   if (custoA < custoB) {
//     const economia = custoB - custoA;
//     console.log(`O Plano A é mais barato (R$ ${custoA.toFixed(2)}). Economia de R$ ${economia.toFixed(2)}.`);
//   } else if (custoB < custoA) {
//     const economia = custoA - custoB;
//     console.log(`O Plano B é mais barato (R$ ${custoB.toFixed(2)}). Economia de R$ ${economia.toFixed(2)}.`);
//   } else {
//     console.log(`Os dois planos têm o mesmo valor: R$ ${custoA.toFixed(2)}.`);
//   }
// }

// Exercício 12

// let urgencia = Number(prompt("Qual é o nível de urgência do atendimento? (1 a 3)"))
// let impacto = Number(prompt("Qual é o nível de impacto do atendimento? (1 a 3)"))

// if (urgencia === 3 && impacto === 3) {
//     console.log("Prioridade: Imediata")
// } else if (urgencia + impacto === 5) {
//     console.log("Prioridade: Alta")
// } else if (urgencia + impacto === 3 || urgencia + impacto === 4) {
//     console.log("Prioridade: Média")
// } else {
//     console.log("Prioridade: Baixa")
// }

// Exercício 13

// let nota1 = Number(prompt("Digite a primeira nota:"))
// let nota2 = Number(prompt("Digite a segunda nota:"))
// let frequencia = Number(prompt("Digite a frequência (em %):"))

// frequencia = frequencia / 100
// if (frequencia < 0.70) {
//     console.log("Aluno reprovado por falta.")
// } else  {
//     let media = (nota1 + nota2)
// } 

// if (frequencia > 0.90) {
//     media = Math.min(media + 0.50, 10)
// }

// if (media >= 6) {
//     console.log("Aluno aprovado.")
// } else {
//     console.log("Aluno reprovado.")
// }

// Exercício 14

// let entrada = prompt("Digite um número:")

// if (entrada === null) {
//   console.log("Operação cancelada");
// } else if (entrada.trim() === "") {
//   console.log("Nada foi digitado");
// } else if (Number.isNaN(Number(entrada))) {
//   console.log("Valor inválido");
// } else {
//   const numero = Number(entrada);
//   console.log(`O dobro é:${numero * 2}`);
// }

//  Teste de comparação com null:
//  Com === (estrita): entrada === null só é verdadeiro quando o usuário clica em Cancelar (null).
//  Com == (frouxa): entrada == null é verdadeiro tanto para null quanto para undefined.
//  (Nota: para string vazia "", "" == null é falso, pois null só equivale a null ou undefined).
//  Usar === é a prática recomendada para evitar conversões de tipo inesperadas.
