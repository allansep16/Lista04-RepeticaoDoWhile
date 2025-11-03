let soma = 0;
let i = 1;
do {
    let num = Number(prompt("Digite o " + i + "º número:"));
    soma += num;
    i++;
} while (i <= 5);
let media = soma / 5;
console.log("Média: " + media.toFixed(2));