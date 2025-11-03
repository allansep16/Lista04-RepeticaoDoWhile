let numero = Number(prompt("Digite um número inteiro:"));
console.log("Dígitos de " + numero + ":");
let numeroStr = Math.abs(numero).toString();
let i = 0;
do {
    console.log(numeroStr[i]);
    i++;
} while (i < numeroStr.length);