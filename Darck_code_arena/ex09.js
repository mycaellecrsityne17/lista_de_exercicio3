const readline = require(`readline`)

let inteiros = 0; 

let n1 = readline.questionInt ("Digite um número inteiro: ") 
let n2 = readline.questionInt ("Digite o segundo número inteiro: ") 
let n3 = readline.questionInt ("Digite o segundo número inteiro: ") 

let maior;
 if (n1 > n2) { 
    if (n1 > n3) { maior = n1; 
    } else { 
        maior = n3; 
    } 
   } else { 
    if (n2 > n3) {
        maior = n2; 
    } else {
         maior = n3;
         } 
        
 } 
 console.log("O maior número é: " + maior)