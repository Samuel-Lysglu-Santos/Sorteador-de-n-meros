function sortear() {
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);

    let numeros = obterNumerosAleatorios(de, ate, quantidade);
    alert(numeros.join(", "));
}

function obterNumerosAleatorios(min, max, quantidade) {
    let resultado = [];

    for (let i = 0; i < quantidade; i++) {
        resultado.push(Math.floor(Math.random() * (max - min + 1)) + min);
        sorteados.push(resultado[i]);
    }

    return resultado;
} 