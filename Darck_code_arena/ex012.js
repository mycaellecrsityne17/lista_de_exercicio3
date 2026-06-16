const readline = require(`readline-sync`);

let quantidadePositivos = 0;
for (let i = 1; i <= 10; i++){
    let numero = readline.questionInt(`Digite o ${i}° número: `);

    if (numero > 0){
        quantidadePositivos++;
    }else if (numero < 0){
        console.log("-> Este número é negativo: ");
    }
}

console.log(`Total de números positivos digitados: ${quantidadePositivos}`);