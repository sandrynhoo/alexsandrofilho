/* Monta o HTML do site a partir de js/config.js.
   O mesmo código roda no navegador (window.RENDER) e no build
   (scripts/build.mjs), que grava o resultado direto no index.html. */
(function (raiz) {
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const ICONES = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 3c.4 2.2 1.9 3.8 4.1 4v3.1a7.4 7.4 0 0 1-4-1.3v6.4A6 6 0 1 1 10.6 9.3v3.2a2.9 2.9 0 1 0 2.9 2.9V3h3.1z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12c0 1.3.1 2.6.4 3.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8zM10 15.2V8.8l5.2 3.2-5.2 3.2z"/></svg>',
  };
  const REDES = [
    ['instagram', 'Instagram', (h) => `https://instagram.com/${h}`],
    ['tiktok', 'TikTok', (h) => `https://www.tiktok.com/@${h}`],
    ['youtube', 'YouTube', (h) => `https://www.youtube.com/@${h}`],
  ];

  // Aceita link completo, "www...", "@perfil" ou "perfil"
  function linkRede(valor, montar) {
    const v = String(valor || '').trim();
    if (!v) return '';
    if (/^https?:\/\//i.test(v)) return v;
    if (/^(www\.)?[a-z0-9-]+\.[a-z]{2,}\//i.test(v)) return 'https://' + v;
    return montar(encodeURIComponent(v.replace(/^@/, '')));
  }
  function arroba(v) {
    const t = String(v || '').trim();
    if (!t) return '';
    if (!/^https?:|\//i.test(t)) return '@' + t.replace(/^@/, '');
    const m = t.match(/@([\w.-]+)/) || t.match(/\.com\/([\w.-]+)/);
    return m ? '@' + m[1] : '';
  }
  const partesNome = (S) => String(S.nome || '').trim().split(/\s+/).filter(Boolean);
  const iniciais = (S) => partesNome(S).map((p) => p[0]).slice(0, 2).join('').toUpperCase() || 'AF';

  // Todos os links de perfis, na ordem do site
  function perfis(S) {
    const lista = [];
    for (const c of S.canais || []) {
      for (const [chave, , montar] of REDES) {
        const url = linkRede(c[chave], montar);
        if (/^https?:\/\//i.test(url) && !lista.includes(url)) lista.push(url);
      }
    }
    return lista;
  }

  // Hash curto do config, para saber se o index.html está em dia
  function hash(S) {
    const t = JSON.stringify(S);
    let h = 5381;
    for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  function nome(S) {
    const p = partesNome(S);
    return p.length > 1
      ? `<span>${esc(p.slice(0, -1).join(' '))}</span> <span class="nome-contorno">${esc(p.at(-1))}</span>`
      : `<span>${esc(S.nome)}</span>`;
  }

  function foto(S) {
    const f = typeof S.foto === 'string' ? { src: S.foto } : (S.foto || {});
    if (!f.src) return `<span>${esc(iniciais(S))}</span>`;
    const srcset = f.srcset ? ` srcset="${esc(f.srcset)}" sizes="(max-width: 560px) 124px, 150px"` : '';
    return `<img src="${esc(f.src)}"${srcset} width="${f.largura || 480}" height="${f.altura || 480}" alt="${esc(f.alt || 'Foto de ' + S.nome)}" fetchpriority="high" decoding="async">`;
  }

  function canais(S) {
    return (S.canais || []).map((c, i) => {
      const botoes = REDES.map(([chave, rotulo, montar]) => {
        const url = linkRede(c[chave], montar);
        const ok = /^https?:\/\//i.test(url);
        const sub = ok ? (arroba(c[chave]) || 'Seguir') : 'em breve';
        const miolo = `<span class="rede-icone">${ICONES[chave]}</span><span class="rede-texto"><strong>${rotulo}</strong><small>${esc(sub)}</small><span class="so-leitor"> (${esc(c.nome)})</span></span><span class="rede-seta" aria-hidden="true">↗</span>`;
        return ok
          ? `<a class="rede" href="${esc(url)}" target="_blank" rel="me noopener">${miolo}</a>`
          : `<span class="rede rede-off">${miolo}</span>`;
      }).join('');
      return `<article class="canal" style="--cor:${esc(c.cor || '#888')}; --atraso:${i * 120}ms">
        <span class="canal-fantasma" aria-hidden="true">${esc(c.nome)}</span>
        <div class="canal-cabeca">
          <span class="canal-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <h3>${esc(c.nome)}</h3>
        </div>
        ${c.descricao ? `<p>${esc(c.descricao)}</p>` : ''}
        <div class="redes">${botoes}</div>
      </article>`;
    }).join('');
  }

  function ficha(S) {
    const f = S.ficha || {};
    const itens = (f.itens || []).map((i) => `<div class="ficha-item"><dt>${esc(i.rotulo)}</dt><dd>${esc(i.valor)}</dd></div>`).join('');
    if (!itens && !f.nome) return '';
    const bandeira = f.bandeira
      ? '<svg class="bandeira" viewBox="0 0 28 20" role="img" aria-label="Brasil"><clipPath id="bandeira-borda"><rect width="28" height="20" rx="4"/></clipPath><g clip-path="url(#bandeira-borda)"><rect width="28" height="20" fill="#009c3b"/><path d="M14 2.6 25.4 10 14 17.4 2.6 10z" fill="#ffdf00"/><circle cx="14" cy="10" r="4.6" fill="#002776"/><path d="M9.6 8.9c2.9-.5 6.2 0 8.7 1.6l-.3.9c-2.4-1.5-5.5-2-8.2-1.6z" fill="#fff"/></g></svg>'
      : '';
    return `${f.nome ? `<p class="ficha-nome">${esc(f.nome)}${bandeira}</p>` : ''}<dl class="ficha-lista">${itens}</dl>`;
  }

  // Posts do X: o link vira o post de verdade quando o script do X carrega
  function postsX(S) {
    return (S.postsX || []).map((p) => {
      const post = typeof p === 'string' ? { url: p } : (p || {});
      const url = String(post.url || '').split('?')[0].replace('https://twitter.com/', 'https://x.com/');
      if (!url) return '';
      const perfil = (url.match(/x\.com\/([\w]+)\/status/) || [])[1];
      // Texto do post com links clicáveis e quebras de linha
      const texto = post.texto
        ? `<p lang="pt" dir="ltr">${esc(post.texto).replace(/https?:\/\/[^\s<]+/g, (l) => `<a href="${l}">${l}</a>`).replace(/\n/g, '<br>')}</p>&mdash; ${esc(S.nome)}${perfil ? ` (@${esc(perfil)})` : ''} <a href="${esc(url)}">${esc(post.data || 'Ver no X')}</a>`
        : `<a href="${esc(url)}">Ver post de ${esc(S.nome)} no X</a>`;
      return `<div class="post-x"><blockquote class="twitter-tweet" data-theme="dark" data-dnt="true" data-conversation="none" data-lang="pt">${texto}</blockquote></div>`;
    }).join('');
  }

  // Foto destacada (16:9) no começo da Biografia, só se imagem.mostrarNoSite for true
  function sobreTexto(S) {
    const im = (S.seo || {}).imagem;
    const fig = im && im.jpg && im.mostrarNoSite
      ? `<figure class="sobre-foto"><picture>${im.webpSrcset ? `<source type="image/webp" srcset="${esc(im.webpSrcset)}" sizes="(max-width: 900px) calc(100vw - 40px), 640px">` : ''}<img src="${esc(im.jpg)}" width="${im.largura}" height="${im.altura}" alt="${esc(im.alt)}" loading="lazy" decoding="async"></picture></figure>`
      : '';
    return fig + (S.sobre || []).map((t) => `<p>${esc(t)}</p>`).join('');
  }

  function rodape(S) {
    const extra = S.rodape ? ` <span class="rodape-ponto" aria-hidden="true">•</span> <span class="rodape-extra">${esc(S.rodape)}</span>` : '';
    return `© <span id="ano">${new Date().getFullYear()}</span> ${esc(S.nome)}${extra}`;
  }

  // Dados estruturados (schema.org): página de perfil de uma pessoa
  function jsonLd(S, dataModificacao) {
    const seo = S.seo || {};
    const url = seo.url;
    const abs = (p) => new URL(p, url).href;
    const im = seo.imagem || {};
    const imagens = [im.jpg, im.webp].filter(Boolean).map((p) => ({
      '@type': 'ImageObject', url: abs(p), contentUrl: abs(p), width: im.largura, height: im.altura, caption: im.alt,
    }));
    const pessoa = {
      '@type': 'Person',
      '@id': url + '#pessoa',
      name: S.nome,
      alternateName: seo.nomeCompleto,
      url,
      image: imagens,
      jobTitle: seo.cargo,
      description: seo.descricaoPessoa,
      disambiguatingDescription: seo.diferenciar,
      nationality: { '@type': 'Country', name: 'Brasil' },
      knowsLanguage: 'pt-BR',
      birthDate: seo.nascimento,
      birthPlace: seo.local ? { '@type': 'Place', name: seo.local } : undefined,
      homeLocation: seo.local ? { '@type': 'Place', name: seo.local } : undefined,
      alumniOf: (seo.formacao || []).map((n) => ({ '@type': 'EducationalOrganization', name: n })),
      knowsAbout: seo.assuntos,
      sameAs: [...new Set([...perfis(S), ...(seo.outrosPerfis || [])])],
    };
    const grafo = [
      { '@type': 'WebSite', '@id': url + '#site', url, name: S.nome, inLanguage: 'pt-BR', publisher: { '@id': url + '#pessoa' } },
      {
        '@type': 'ProfilePage', '@id': url + '#pagina', url, name: seo.titulo, description: seo.descricao,
        inLanguage: 'pt-BR', isPartOf: { '@id': url + '#site' }, dateModified: dataModificacao,
        primaryImageOfPage: imagens[0], mainEntity: pessoa,
      },
    ];
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }, (k, v) => (v === undefined ? undefined : v), 2);
  }

  const R = { esc, iniciais, nome, foto, canais, postsX, ficha, sobreTexto, rodape, jsonLd, perfis, hash };
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
  else raiz.RENDER = R;
})(typeof window !== 'undefined' ? window : globalThis);
