let vetor = [];
let semDuplicados = [];

// Ler 10 números
for(let i = 0; i < 10; i++) {

    let numero = parseInt(prompt("Digite um número:"));

    vetor.push(numero);
}

// Remover duplicados
for(let i = 0; i < vetor.length; i++) {

    let encontrou = false;

    // Verifica se já existe
    for(let j = 0; j < semDuplicados.length; j++) {

        if(vetor[i] === semDuplicados[j]) {
            encontrou = true;
        }
    }

    // Adiciona se não existir
    if(encontrou === false) {
        semDuplicados.push(vetor[i]);
    }
}

// Mostrar resultados com alert
alert("Vetor original: " + vetor);

alert("Vetor sem duplicados: " + semDuplicados);