let soma = 0;
let i = 1;
do {
    let nome = prompt("Digite o nome da " + i + "ª pessoa:");
    let idade = Number(prompt("Digite a idade de " + nome + ":"));
    soma += idade;
    i++;
} while (i <= 5);
let media = soma / 5;
console.log("Média das idades: " + media.toFixed(2));