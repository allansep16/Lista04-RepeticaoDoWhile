let numero = Number(prompt("Digite um número inteiro:"));
let divisores = 0;
let i = 1;
do {
    if (numero % i === 0) {
        divisores++;
    }
    i++;
} while (i <= numero);
if (divisores === 2) {
    console.log(numero + " é um número primo.");
} else {
    console.log(numero + " não é um número primo.");
}