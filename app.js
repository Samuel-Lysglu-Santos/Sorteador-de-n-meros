function sortear() {
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);

    let numeros = obterNumerosAleatorios(de, ate, quantidade);
    alert("Números sorteados: " + numeros.join(", "));
    listaDeNumerosSorteados = numeros;
    exibirNumerosSorteados();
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

let listaDeNumerosSorteados = [];
function exibirNumerosSorteados() {
  let campo = document.getElementById("resultado");
  campo.innerHTML = "Números sorteados: " + listaDeNumerosSorteados.join(", ");

   if (listaDeNumerosSorteados.length === 0) {
    campo.innerHTML = 'Nenhum número sorteado ainda.';
  } else {
    // O join(', ') junta os itens do array separados por vírgula e espaço
    campo.innerHTML = `Números sorteados: ${listaDeNumerosSorteados.join(', ')}`;
  }
}
