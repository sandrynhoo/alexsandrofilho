// Gera as partes do index.html e o sitemap.xml a partir de js/config.js.
// Sem dependências: só Node.js 18 ou mais novo.
//
//   node scripts/build.mjs           atualiza index.html e sitemap.xml
//   node scripts/build.mjs --check   só confere se estão em dia (sai com erro se não)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ler = (f) => fs.readFileSync(path.join(raiz, f), 'utf8');
const conferir = process.argv.includes('--check');

// Carrega config.js e render.js do mesmo jeito que o navegador
const ctx = { window: {}, module: { exports: {} }, URL };
vm.createContext(ctx);
vm.runInContext(ler('js/config.js'), ctx, { filename: 'js/config.js' });
vm.runInContext(ler('js/render.js'), ctx, { filename: 'js/render.js' });
const S = ctx.window.SITE;
const R = ctx.module.exports;
const seo = S.seo || {};
const esc = R.esc;
const abs = (p) => new URL(p, seo.url).href;

// Erros que quebrariam a página ou o compartilhamento
const erros = [];
const existe = (p, onde) => { if (p && !fs.existsSync(path.join(raiz, p))) erros.push(`${onde}: arquivo não encontrado: ${p}`); };
for (const k of ['url', 'titulo', 'descricao']) if (!seo[k]) erros.push(`seo.${k} está vazio`);
const im = seo.imagem || {};
existe(im.jpg, 'seo.imagem.jpg'); existe(im.webp, 'seo.imagem.webp');
for (const parte of String(im.webpSrcset || '').split(',')) existe(parte.trim().split(/\s+/)[0], 'seo.imagem.webpSrcset');
const foto = typeof S.foto === 'string' ? { src: S.foto } : (S.foto || {});
existe(foto.src, 'foto.src');
for (const parte of String(foto.srcset || '').split(',')) existe(parte.trim().split(/\s+/)[0], 'foto.srcset');
if (erros.length) { console.error('✗ ' + erros.join('\n✗ ')); process.exit(1); }

// Data da última mudança de conteúdo: mantém a atual se o conteúdo não mudou
const htmlAtual = ler('index.html');
const hashNovo = R.hash(S);
const hashAtual = (htmlAtual.match(/data-config="([^"]*)"/) || [])[1];
const dataAtual = (htmlAtual.match(/"dateModified": "([^"]+)"/) || [])[1];
const hoje = new Date().toISOString().slice(0, 10);
const data = hashAtual === hashNovo && dataAtual ? dataAtual : hoje;

const imgJpg = abs(im.jpg);
const meta = `
  <title>${esc(seo.titulo)}</title>
  <meta name="description" content="${esc(seo.descricao)}">
  <link rel="canonical" href="${esc(seo.url)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="author" content="${esc(S.nome)}">
  <meta property="og:type" content="profile">
  <meta property="og:url" content="${esc(seo.url)}">
  <meta property="og:site_name" content="${esc(S.nome)}">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:title" content="${esc(seo.titulo)}">
  <meta property="og:description" content="${esc(seo.descricaoCurta || seo.descricao)}">
  <meta property="og:image" content="${esc(imgJpg)}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="${im.largura}">
  <meta property="og:image:height" content="${im.altura}">
  <meta property="og:image:alt" content="${esc(im.alt)}">
  <meta property="profile:first_name" content="${esc(String(S.nome).split(' ')[0])}">
  <meta property="profile:last_name" content="${esc(String(S.nome).split(' ').slice(1).join(' '))}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(seo.titulo)}">
  <meta name="twitter:description" content="${esc(seo.descricaoCurta || seo.descricao)}">
  <meta name="twitter:image" content="${esc(imgJpg)}">
  <meta name="twitter:image:alt" content="${esc(im.alt)}">
  <script type="application/ld+json">
${R.jsonLd(S, data)}
  </script>
  `;

const blocos = {
  meta,
  marca: R.iniciais(S),
  foto: R.foto(S),
  nome: R.nome(S),
  titulo: esc(S.titulo),
  canais: R.canais(S),
  postsX: R.postsX(S),
  ficha: R.ficha(S),
  sobre: R.sobreTexto(S),
  rodape: R.rodape(S),
};

let html = htmlAtual;
for (const [nome, conteudo] of Object.entries(blocos)) {
  const re = new RegExp(`(<!--gerar:${nome}-->)[\\s\\S]*?(<!--/gerar:${nome}-->)`);
  if (!re.test(html)) { console.error(`✗ marcador <!--gerar:${nome}--> não encontrado no index.html`); process.exit(1); }
  html = html.replace(re, (_, a, b) => a + conteudo + b);
}
html = html.replace(/data-config="[^"]*"/, `data-config="${hashNovo}"`);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${esc(seo.url)}</loc>
    <lastmod>${data}</lastmod>
    <image:image>
      <image:loc>${esc(imgJpg)}</image:loc>
    </image:image>
  </url>
</urlset>
`;

const saidas = { 'index.html': html, 'sitemap.xml': sitemap };
let desatualizados = 0;
for (const [f, conteudo] of Object.entries(saidas)) {
  const atual = fs.existsSync(path.join(raiz, f)) ? ler(f) : '';
  if (atual === conteudo) { console.log(`✓ ${f} em dia`); continue; }
  desatualizados++;
  if (conferir) console.error(`✗ ${f} desatualizado: rode node scripts/build.mjs`);
  else { fs.writeFileSync(path.join(raiz, f), conteudo); console.log(`✓ ${f} atualizado`); }
}
if (conferir && desatualizados) process.exit(1);
