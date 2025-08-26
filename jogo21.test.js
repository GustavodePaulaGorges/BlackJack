// jogo21.test.js - Testes unitários do Jogo21 (esqueleto para alunos preencherem)

(() => {
  console.log("Iniciando testes do Jogo21...");

  // Criar um baralho e testar seu tamanho
  const baralho = Jogo21.criarBaralho();
  console.assert(baralho.length === 52, "Baralho nao possui 52 cartas");

  // Embaralhar o baralho e testar tamanho
  const baralhoEmbaralhado = Jogo21.embaralhar([...baralho]);
  console.assert(baralhoEmbaralhado.length === 52, "Baralho nao possui 52 cartas");

  // Testar cálculo de pontos com cartas simples
  let mao = [{face:'2', naipe:'♠'}, {face:'3', naipe:'♥'}];
  const pontosSimple = Jogo21.calcularPontos(mao);
  console.assert(pontosSimple === 5, "Calculo de pontos com cartas simples incorreto");

  // Testar cálculo de pontos com Ás valendo 11
  mao = [{face:'A', naipe:'♠'}, {face:'9', naipe:'♦'}];
  const pontosAce11 = Jogo21.calcularPontos(mao);
  console.assert(pontosAce11 === 20, "Calculo de pontos com As valendo 11 incorreto");

  // Testar cálculo de pontos com Ás valendo 1
  mao = [{face:'A', naipe:'♠'}, {face:'9', naipe:'♦'}, {face:'5', naipe:'♥'}];
  const pontosAce1 = Jogo21.calcularPontos(mao);
  console.assert(pontosAce1 === 15, "Calculo de pontos com As valendo 1 incorreto");

  // Testar iniciar jogo - verificar tamanho do baralho e mãos do jogador e dealer
  const estado = Jogo21.iniciarJogo();
  console.assert(estado.baralho.length === 52 - 4, "Baralho nao reduzido corretamente apos iniciar jogo"); // 4 cartas já retiradas
  console.assert(estado.maoJogador.length === 2, "Jogador deve começar com 2 cartas");
  console.assert(estado.maoDealer.length === 2, "Dealer deve começar com 2 cartas");

  // Testar jogador pedir carta (hit)
  let estadoHit = Jogo21.jogadorHit({...estado, baralho: [...estado.baralho], maoJogador: [...estado.maoJogador]});
  console.assert(estadoHit.maoJogador.length === estado.maoJogador.length + 1, "Jogador deve ter mais cartas apos hit");

  // Testar turno do dealer
  let estadoDealer = Jogo21.dealerTurn({...estado, baralho: [...estado.baralho], maoDealer: [...estado.maoDealer], status: 'jogando'});
  console.assert(
    ['vitoria', 'derrota', 'empate', 'jogando'].includes(estadoDealer.status),
    "Status apos dealerTurn deve ser atualizado para um estado valido"
  );

  // Testar verificação de vencedor
  const statusPossiveis = ['vitoria', 'derrota', 'empate', 'jogando'];
  console.assert(
    statusPossiveis.includes(estadoDealer.status),
    "Status deve ser um dos: vitoria, derrota, empate, jogando"
  );

  console.log("✅ Todos os testes do Jogo21 passaram (quando completos).");
})();
