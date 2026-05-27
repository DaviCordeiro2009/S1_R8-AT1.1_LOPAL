let numeros = [];
let soma = 0;
for (let i = 1; i <= 10; i++) {
    let numero = Number(prompt("Digite o numero: " + i));
    if (numero % 2 == 0) {
        soma += numero;
    }
}

alert(soma);