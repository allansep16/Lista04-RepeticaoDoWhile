let numero = Number(prompt("Digite um número:"));
let soma = 0;
let i = 2;
do {
    if (i <= numero) {
        soma += i;
    }
    i += 2;
} while (i <= numero);
console.log("Soma dos números pares de 1 a " + numero + ": " + soma);