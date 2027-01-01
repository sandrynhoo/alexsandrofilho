(function () {
  const S = window.SITE || {};
  const R = window.RENDER;
  const $ = (id) => document.getElementById(id);

  // O conteúdo já vem pronto no index.html (gerado por scripts/build.mjs).
  // Só remonta se o config.js mudou e o build ainda não foi rodado.
  if (R && document.documentElement.dataset.config !== R.hash(S)) {
    $('marca').textContent = R.iniciais(S);
    $('foto').innerHTML = R.foto(S);
    $('nome').innerHTML = R.nome(S);
    $('titulo').textContent = S.titulo || '';
    $('listaCanais').innerHTML = R.canais(S);
    $('listaX').innerHTML = R.postsX(S);
    $('ficha').innerHTML = R.ficha(S);
    $('sobreTexto').innerHTML = R.sobreTexto(S);
    $('rodape').innerHTML = R.rodape(S);
  }
  if (!(S.sobre || []).length) {
    $('biografia')?.remove();
    document.querySelector('.menu a[href="#biografia"]')?.remove();
  }
  if (!(S.postsX || []).length) $('no-x')?.remove();

  // Script do X: só carrega quando a seção "No X" chega perto da tela
  const secaoX = $('no-x');
  if (secaoX) {
    const carregarX = () => {
      if (document.getElementById('x-widgets')) return;
      const sc = document.createElement('script');
      sc.id = 'x-widgets'; sc.async = true; sc.src = 'https://platform.x.com/widgets.js'; sc.charset = 'utf-8';
      document.body.appendChild(sc);
    };
    if ('IntersectionObserver' in window) {
      const ioX = new IntersectionObserver((itens) => {
        if (itens.some((i) => i.isIntersecting)) { ioX.disconnect(); carregarX(); }
      }, { rootMargin: '400px 0px' });
      ioX.observe(secaoX);
    } else carregarX();
  }

  const ano = $('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // Cartões aparecem ao rolar
  const cards = document.querySelectorAll('.canal');
  const blocos = document.querySelectorAll('.canal, .sobre');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((itens) => itens.forEach((it) => {
      if (it.isIntersecting) { it.target.classList.add('visivel'); io.unobserve(it.target); }
    }), { threshold: 0.15 });
    blocos.forEach((c) => {
      // Só esconde o que ainda está fora da tela, para não piscar o que já aparece
      if (c.getBoundingClientRect().top > innerHeight) { c.classList.add('animar'); io.observe(c); }
    });
  }

  // Brilho que segue o mouse nos cartões (uma atualização por quadro)
  cards.forEach((c) => {
    let pendente = null;
    c.addEventListener('pointermove', (e) => {
      if (pendente) return;
      pendente = requestAnimationFrame(() => {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', `${e.clientX - r.left}px`);
        c.style.setProperty('--my', `${e.clientY - r.top}px`);
        pendente = null;
      });
    }, { passive: true });
  });

  // Menu hambúrguer
  const botao = $('menuBotao'), menu = $('menu');
  const abrir = (sim) => {
    botao.setAttribute('aria-expanded', String(sim));
    document.body.classList.toggle('menu-aberto', sim);
  };
  botao.addEventListener('click', (e) => { e.stopPropagation(); abrir(botao.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });
  document.addEventListener('click', (e) => { if (!menu.contains(e.target)) abrir(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && botao.getAttribute('aria-expanded') === 'true') { abrir(false); botao.focus(); } });
})();
