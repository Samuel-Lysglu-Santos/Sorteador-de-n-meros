function sortear() {
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);

    let numeros = obterNumerosAleatorios(de, ate, quantidade);
    alert("Números sorteados: " + numeros.join(", "));
}

function obterNumerosAleatorios(min, max, quantidade) {
    let resultado = [];
    if (quantidade > (max - min + 1)) {
        alert("Quantidade de números solicitada é maior do que o intervalo disponível.");
        return resultado;
    }
    while (resultado.length < quantidade) {
        let numero = Math.floor(Math.random() * (max - min + 1)) + min;
        if (!resultado.includes(numero)) {
            resultado.push(numero);
        }
    }
    return resultado;
}