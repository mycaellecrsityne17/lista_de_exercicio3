const readline = require(`readline-sync`);
let numero = readline.questionInt(`Digite um numero inteiro positivo:  `);
let fatorial = 1;

for (let i = numero; i > 1; i--){
    fatorial *= i;
}

console.log("O fatorial é: " + fatorial)