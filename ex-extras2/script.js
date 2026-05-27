const resultado = []
let valorinicial = parseInt(prompt("Digite o valor inicial"));
let valorfinal = parseInt(prompt("Digite o valor final"));
let incremento = parseInt(prompt("Digite o incremento"));
for (let valores = valorinicial; valores <= valorfinal; valores += incremento) {
    resultado.push(valores)
}

alert(resultado.join(', '))