let numeros = [];
const resultado = [];
for (let i = 30; i >= 1; i --) {
    if (i % 4 === 0) {
        resultado.push(`[${i}]`)
    } else {
        resultado.push(i);
    }
}
alert(resultado.join(", "));