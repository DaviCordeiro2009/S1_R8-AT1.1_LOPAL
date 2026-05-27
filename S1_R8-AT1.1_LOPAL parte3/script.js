let numeros = [10];
let contador = 0;
for (let i = 0; i < 10; i++) {
    numeros[i] = parseInt(prompt("digite um numero inteiro:"));
}
let procurar = parseInt(prompt("Qual numero voce quer:"))
for (let i = 0; i < 10; i++) {
    if(numeros[i] == numeros); {
        contador ++;
    }
}
alert("Vetor:" + numeros);
alert("O numero" + procurar + "apareceu" + contador + "vezes nos que falou.");