function iniciarSorteador() {
    document.getElementById("video-abertura").pause();
    document.getElementById("abertura").hidden = true;
    document.getElementById("sorteador").hidden = false;
}

function reiniciar() {
    document.getElementById("quantidade").value = "";
    document.getElementById("de").value = "";
    document.getElementById("ate").value = "";
    exibirNumerosSorteados([]);
    alterarStatusBotao();
}

function sortear() {
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);

    let numeros = obterNumerosAleatorios(de, ate, quantidade);
    exibirNumerosSorteados(numeros);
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

alterarStatusBotao();


// Exemplo selecionando o label que está dentro da div 'resultado'
let textoResultado = document.querySelector('#resultado label');
// Removido: textoResultado.textContent = `Números sorteados: ${sorteados}`;
function exibirNumerosSorteados(listaDeNumerosSorteados = []) {
  let campo = document.querySelector('#resultado label');

  if (listaDeNumerosSorteados.length === 0) {
    campo.textContent = 'Nenhum número sorteado ainda.';
  } else {
    // O join(', ') junta os itens do array separados por vírgula e espaço
    campo.textContent = `Números sorteados: ${listaDeNumerosSorteados.join(', ')}`;
  }
}

function alterarStatusBotao() {
    let botao = document.getElementById("btn-reiniciar");
    if(botao.classList.contains("botao-desabilitado")) {
        botao.classList.remove("botao-desabilitado");
        botao.classList.add("botao-habilitado");
    }   else {
        botao.classList.remove("botao-habilitado");
        botao.classList.add("botao-desabilitado");
    }
    if (document.getElementById("quantidade").value === "" || document.getElementById("de").value === "" || document.getElementById("ate").value === "") {
        botao.disabled = true;
    } else {
        botao.disabled = false;
    }
}