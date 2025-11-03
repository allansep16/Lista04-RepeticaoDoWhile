let soma = 0;
let contador = 0;
let nome;
do {
    nome = prompt("Digite o nome da pessoa (ou 'fim' para encerrar):");
    if (nome.toLowerCase() !== "fim") {
        let idade = Number(prompt("Digite a idade de " + nome + ":"));
        soma += idade;
        contador++;
    }
} while (nome.toLowerCase() !== "fim");
if (contador > 0) {
    let media = soma / contador;
    console.log("Média das idades: " + media.toFixed(2));
} else {
    console.log("Nenhuma pessoa foi cadastrada.");
}