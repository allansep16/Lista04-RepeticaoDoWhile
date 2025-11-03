let numero = Number(prompt("Digite um número para a sequência de Fibonacci:"));
let a = 0, b = 1;
console.log(a);
if (numero >= 1) {
    do {
        console.log(b);
        let temp = a + b;
        a = b;
        b = temp;
    } while (b <= numero);
}