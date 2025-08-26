// jogo21.js - Lógica do Jogo21 (esqueleto para alunos preencherem)

const Jogo21 = (() => {
  const valoresCartas = {
    '2': 2, '3': 3, '4': 4, '5': 5,
    '6': 6, '7': 7, '8': 8, '9': 9,
    '10': 10, 'J': 10, 'Q': 10, 'K': 10, 'A': 11
  };

  const naipes = ["♠", "♦", "♥", "♣"]

  var baralho;

  // Cria um baralho padrão de 52 cartas
  function criarBaralho() {
    let novoBaralho = []
    Object.keys(valoresCartas).forEach(valor => {
      naipes.forEach(naipe => {
        novoBaralho.push({ face: valor, naipe: naipe })
      })
    })

    return novoBaralho;
  }

  // Embaralha o baralho usando Fisher-Yates
  function embaralhar(baralho) {
    let embaralhado = baralho
    let i = embaralhado.length
    let j;
    let temp;
    while (--i > 0) {
      j = Math.floor(Math.random() * (i + 1));
      temp = embaralhado[j];
      embaralhado[j] = embaralhado[i];
      embaralhado[i] = temp;
    }

    return embaralhado;
  }

  function cortar(baralho) {
    var metadeDeCima = baralho.slice(0, 26);
    var metadeDeBaixo = baralho.slice(26);

    return metadeDeBaixo.concat(metadeDeCima);
  }

  // Calcula a pontuação da mão, considerando Ás como 1 ou 11
  function calcularPontos(mao) {
    let pontos = 0;
    let aces = 0
    mao.forEach(carta => {
      if (carta.face !== 'A') {
        pontos+= valoresCartas[carta.face]
      } else {
        aces++
      }
    })

    for (let i = 0; i < aces; i++) {
      if ((pontos + 11 > 21)) {
        pontos+= 1
      } else {
        pontos+= 11
      }
    }
  
    return pontos;
  }

  // Inicializa o jogo com baralho embaralhado, mãos do jogador e dealer
  function iniciarJogo() {
    baralho = criarBaralho()
    baralho = embaralhar(baralho)
    baralho = cortar(baralho)

    let cartasDealer = baralho.splice(0, 2);
    let cartasJogador = baralho.splice(0, 2);

    return { maoDealer: cartasDealer, maoJogador: cartasJogador, status: 'jogando', baralho: baralho };
  }

  // Jogador compra uma carta (hit)
  function jogadorHit(estado) {
    let novaMao = estado.maoJogador;
    novaMao.push(...baralho.splice(0, 1))
    let pontosJogador = calcularPontos(novaMao)

    let status = pontosJogador > 21 ? 'derrota' : 'jogando';

    return {...estado, maoJogador: novaMao, status: status, baralho: baralho}
  }

  // Dealer compra cartas até alcançar 17 pontos ou mais
  function dealerTurn(estado) {
    let novaMao = estado.maoDealer;
    let dealerPontos = calcularPontos(novaMao);
    
    while (dealerPontos < 17) {
      novaMao.push(...baralho.splice(0, 1))
      dealerPontos = calcularPontos(novaMao)
    }

    novoEstado = {...estado, maoDealer: novaMao, baralho: baralho} 

    return verificarVencedor(novoEstado)
  }

  // Verifica o status do jogo: vitória, derrota, empate, jogando
  function verificarVencedor(estado) {
    let pontosJogador = calcularPontos(estado.maoJogador)
    let pontosDealer = calcularPontos(estado.maoDealer)

    if (pontosDealer > 21) {
      return {...estado, status: 'vitoria', baralho: baralho };
    }

    if (pontosJogador > pontosDealer) {
      return {...estado, status: 'vitoria', baralho: baralho};
    } else if (pontosJogador < pontosDealer) {
      return {...estado, status: 'derrota', baralho: baralho};
    } else {
      return {...estado, status: 'empate', baralho: baralho};
    }
  }

  return {
    criarBaralho,
    embaralhar,
    calcularPontos,
    iniciarJogo,
    jogadorHit,
    dealerTurn,
    verificarVencedor
  };
})();
