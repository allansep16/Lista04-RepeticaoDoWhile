let numero = Number(prompt("Digite um número para ver a tabuada:"));
let i = 1;
do {
    console.log(numero + " x " + i + " = " + (numero * i));
    i++;
} while (i <= 10);