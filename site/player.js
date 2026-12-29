// Demonstração do player na página inicial. Sem JavaScript, o verso do meio fica parado na tela.
(() => {
  const caixa = document.getElementById('versos');
  const player = document.querySelector('.player');
  if (!caixa || !player) return;
  const versos = JSON.parse(caixa.dataset.versos);
  const linhas = [...caixa.children];
  const blocos = [...player.querySelectorAll('.blocos i')];
  const tempo = player.querySelector('.tempo');
  const total = versos.reduce((n, [v]) => n + v.split(' ').length, 0);
  let atual = 1;
  let cantadas = caixa.querySelectorAll('.cantada').length;
  let tocando = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  function desenha() {
    linhas.forEach((linha, i) => {
      const [original, traducao] = versos[(atual + i - 1 + versos.length) % versos.length];
      const [p, t] = linha.children;
      t.textContent = traducao;
      if (i !== 1) return void (p.textContent = original);
      const palavras = original.split(' ');
      p.replaceChildren(
        ...palavras.map((palavra, n) => {
          const s = document.createElement('span');
          s.className = n < cantadas ? 'palavra cantada' : 'palavra';
          s.textContent = palavra + (n < palavras.length - 1 ? ' ' : '');
          return s;
        }),
      );
    });
    const antes = versos.slice(0, atual).reduce((n, [v]) => n + v.split(' ').length, 0) + cantadas;
    blocos.forEach((b, i) => b.classList.toggle('cheio', i < Math.round((antes / total) * blocos.length)));
    const s = 84 + antes;
    tempo.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }
  function vai(passo) {
    atual = (atual + passo + versos.length) % versos.length;
    cantadas = 0;
    desenha();
  }
  setInterval(() => {
    if (!tocando || document.hidden || player.classList.contains('sem-letra')) return;
    if (cantadas >= versos[atual][0].split(' ').length) return vai(1);
    cantadas += 1;
    desenha();
  }, 700);

  const acoes = {
    antes: () => vai(-1),
    depois: () => vai(1),
    tocar: () => (tocando = !tocando),
    traducao: () => player.classList.toggle('sem-traducao'),
    letra(botao) {
      const some = player.classList.toggle('sem-letra');
      const texto = botao.textContent;
      botao.textContent = botao.dataset.exibir;
      botao.dataset.exibir = texto;
      botao.setAttribute('aria-expanded', String(!some));
    },
  };
  player.addEventListener('click', (e) => {
    const botao = e.target.closest('[data-acao]');
    if (botao) acoes[botao.dataset.acao](botao);
  });
})();
