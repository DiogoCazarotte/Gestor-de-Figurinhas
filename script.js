function calcularPorcentagem(total, coladas) {
  var percentual = (coladas / total) * 100;
  return percentual;
}

function calcularFaltantes(total, coladas) {
  var faltantes = total - coladas;
  return faltantes;
}

function gerarStatusMensagem(porcentagem) {
  if (porcentagem === 100) {
    return "ÁLBUM COMPLETO! Você é um mestre colecionador!";
  } else if (porcentagem >= 50) {
    return "Falta pouco! Mais da metade já foi!";
  } else {
    return "O álbum está no início, bora trocar!";
  }
}

function calcularCustoEstimado(faltantes) {
  var pacotesNecessarios = Math.ceil(faltantes / 5);
  var custoEstimado = pacotesNecessarios * 5;
  return custoEstimado;
}

function atualizarPainel() {
  var total = Number(document.getElementById("totalFigurinhas").value);
  var coladas = Number(document.getElementById("figurinhasColadas").value);
  var repetidas = Number(document.getElementById("figurinhasRepetidas").value);

  var porcentagem = calcularPorcentagem(total, coladas);
  var faltantes = calcularFaltantes(total, coladas);
  var statusMensagem = gerarStatusMensagem(porcentagem);
  var custoEstimado = calcularCustoEstimado(faltantes);

  var painel = document.getElementById("resultado");
  painel.innerHTML =
    "Progresso: " + porcentagem.toFixed(1) + "%\n" +
    "Figurinhas faltando: " + faltantes + "\n" +
    "Figurinhas repetidas: " + repetidas + "\n" +
    "Status: " + statusMensagem + "\n" +
    "Custo mínimo estimado para completar: R$ " + custoEstimado.toFixed(2);
}
