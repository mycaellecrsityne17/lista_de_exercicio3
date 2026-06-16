const readline = require (`readline-sync`)

let soma = 0;
for(let i = 1; i <= 5; i++){
    let numero = readlinesync.questonInt(`Digite o ${i} numero inteiro: `)
    soma += numero
}
console.log(`À soma para estes numeros é: ${soma}`)
 
