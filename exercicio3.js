// exercicio 15
// let finalPlaca = Number(prompt("Qual é o final da placa"));
// let diaSemana = prompt("Qual é o dia da semana").toLowerCase();
// let hora = Number(prompt("Qual é a hora"));

// function verificarHora(finalPlaca, diaSemana, hora) {
//   const horarioPico = (hora >= 7 && hora <= 10) || (hora >= 17 && hora <= 20);

//   if (!horarioPico) {
//     return "Liberado: fora do horário.";
//   }

//   diaSemana = diaSemana
//     .toLowerCase()
//     .normalize("NFD")
//     .replace(/[\u0300-\u036f]/g, ""); // aqui o código muda caracteres especiais para normais, então o ç de terça vai vir como c, ficando terca e permitindo o usuario escrever como quiser

//   switch (diaSemana) {
//     case "segunda":
//       if (finalPlaca === 1 || finalPlaca === 2) {
//         return "Bloqueado: veículo no rodízio.";
//       }
//       break;
//     case "terca":
//       if (finalPlaca === 3 || finalPlaca === 4) {
//         return "Bloqueado: veículo no rodízio.";
//       }
//       break;
//     case "quarta":
//       if (finalPlaca === 5 || finalPlaca === 6) {
//         return "Bloqueado: veículo no rodízio.";
//       }
//       break;
//     case "quinta":
//       if (finalPlaca === 7 || finalPlaca === 8) {
//         return "Bloqueado: veículo no rodízio.";
//       }
//       break;
//     case "sexta":
//       if (finalPlaca === 9 || finalPlaca === 0) {
//         return "Bloqueado: veículo no rodízio.";
//       }
//       break;
//   }

//   return "Liberado: placa permitida.";
// }

// console.log(verificarHora(finalPlaca, diaSemana, hora));

// exercicio 16

// let statusHTTP = Number(prompt("Qual é o status do código?"))

// switch(statusHTTP) {
//     case 200:
//         console.log("significa que a requisição feita ao servidor deu certo e foi processada sem falhas.");
//         break;
//     case 201:
//         console.log("indica que uma requisição foi bem-sucedida e um novo recurso foi criado no servidor")
//         break;
//     case 301:
//         console.log("significa que uma página ou recurso mudou de endereço de forma definitiva para uma nova URL.")
//         break;
//     case 400:
//         console.log("significa que o servidor não conseguiu entender ou processar a solicitação enviada pelo seu navegador ou aplicativo porque há algum problema nela");
//         break;
//     case 401:
//         console.log("significa que a solicitação feita ao servidor requer autenticação do usuário, ou seja, é necessário fornecer credenciais válidas para acessar o recurso solicitado.");
//         break;
//     case 403:
//         console.log("significa que o servidor entendeu a solicitação, mas se recusa a atendê-la. Em outras palavras, o acesso ao recurso solicitado é proibido.");
//         break;
//     case 404:
//         console.log("significa que o servidor não conseguiu encontrar o recurso solicitado. Em outras palavras, a página ou recurso que você está tentando acessar não existe no servidor.");
//         break;
//     case 500:
//         console.log("significa que houve um erro interno no servidor ao processar a solicitação. Em outras palavras, o servidor encontrou uma condição inesperada que o impediu de atender à solicitação.");
//         break;
//     default:
//         if (statusHTTP >= 200 && statusHTTP < 300) {
//             console.log("Código 2xx: sucesso.");
//         } else if (statusHTTP >= 400 && statusHTTP < 500) {
//             console.log("Código 4xx: erro do cliente.");
//         } else if (statusHTTP >= 500 && statusHTTP < 600) {
//             console.log("Código 5xx: erro do servidor.");
//         } else {
//             console.log("Código de status HTTP não reconhecido.");
//         }
// }

// exercício 17

// let statusDelivery = prompt("Qual é o status da entrega?").toLowerCase();

// switch (statusDelivery) {
//     case "p":
//     case "a":
//         if (statusDelivery === "p") {
//             console.log("Pendente e pode ser cancelado");
//         } else {
//             console.log("Aceito e pode ser cancelado");
//         }
//         break;
//     case "s":
//         console.log("Saiu para entrega e não pode ser cancelado");
//         break;
//     case "e":
//         console.log("Entregue e não pode ser cancelado");
//         break;
//     case "c":
//         console.log("Cancelado e não pode ser cancelado");
//         break;
//     default:
//         console.log("Status de entrega inválido");
// }

// exercício 18

// let real = Number(prompt("Qual é o valor em reais?"));
// let moeda = prompt("Qual é a moeda de destino? (dolar, euro, libra, peso, yen)").toLowerCase();

// let cambio = {
//     "dolar": 5.25,
//     "euro": 5.50,
//     "libra": 6.20,
//     "peso": 0.26,
//     "yen": 0.038
// }

// let cotacao;

// switch (moeda) {
//     case "dolar":
//         cotacao = cambio.dolar;
//         break;
//     case "euro":
//         cotacao = cambio.euro;
//         break;
//     case "libra":
//         cotacao = cambio.libra;
//         break; 
//     case "peso":
//         cotacao = cambio.peso;
//         break;
//     case "yen":
//         cotacao = cambio.yen;
//         break;
//     default:
//         console.log("Moeda inválida");
//         break;
// } if (cotacao) {
//     let conversaoComTaxa = cotacao * 1.02
//     let convertido = real / conversaoComTaxa;
//     console.log(`O valor de R$${real.toFixed(2)} convertido para ${moeda} é ${convertido.toFixed(2)}`);
// }

// exercício 19

// let consumokWh = Number(prompt("Qual é o consumo de kWh?"));
// let bandeira = prompt("Qual é a bandeira? (verde, amarela, vermelha1, vermelha2)").toLowerCase();

// const valorPorKWh = 0.80;

// let groupBandeira = {
//     "verde": 0,
//     "amarela": 0.02,
//     "vermelha1": 0.04,
//     "vermelha2": 0.08
// };

// let taxa;

// switch (bandeira) {
//     case "verde":
//         taxa = groupBandeira.verde;
//         break;
//     case "amarela":
//         taxa = groupBandeira.amarela;
//         break;
//     case "vermelha1":
//         taxa = groupBandeira.vermelha1;
//         break;
//     case "vermelha2":
//         taxa = groupBandeira.vermelha2;
//         break;
//     default:
//         console.log("Bandeira inválida");
//         break;
// }

// if (taxa !== undefined) {
//     let valorBase = consumokWh * valorPorKWh;
//     let valorTotal = valorBase * (1 + taxa);
//     console.log(`O valor da conta de energia é R$${valorTotal.toFixed(2)}`);
// }