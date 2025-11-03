let numero = Number(prompt("Digite um número para calcular o fatorial:"));
let fatorial = 1;
let i = 1;
do {
    fatorial *= i;
    i++;
} while (i <= numero);
console.log("Fatorial de " + numero + ": " + fatorial);