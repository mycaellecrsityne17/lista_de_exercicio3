const readline = require (`readline-sync`)

let quantidadeAlunos = readline.questionInt("Quantos alunos existem na turma?")

let soma = 0; 
let acimaMedia = 0;
 let abaixoMedia = 0; 
 
 let notas = []; 

for (let i = 1; i <= quantidadeAlunos; i++){
   let nota = readline.questionFloat("Digite a nota do aluno " + i + ": "); 
   notas[i] = nota;
    soma = soma + nota; 
    } 
   
    let media = soma / quantidadeAlunos; 

 for (let i = 1; i <= quantidadeAlunos; i++){
     if (notas[i] >= media) {
         acimaMedia++; 
     } 
     else { abaixoMedia++; } 
    }
    
    console.log("Média da turma: " + media); 
     console.log("Alunos acima da média: " + acimaMedia); 
     console.log("Alunos abaixo da média: " + abaixoMedia);