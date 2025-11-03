let numero = Number(prompt("Digite um número inteiro positivo:"));
console.log("Divisores de " + numero + ":");
let i = 1;
do {
    if (numero % i === 0) {
        console.log(i);
    }
    i++;
} while (i <= numero);