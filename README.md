# alexsandrofilho.com

Site pessoal de Alexsandro Filho.

Página com o seu nome e as suas mídias sociais: **Esportes**, **IRL** e **Tech**, cada um com Instagram, TikTok e YouTube. É feito só em HTML, CSS e JavaScript, sem banco de dados e sem dependências.

## Como editar

Tudo o que aparece no site fica em **`js/config.js`**:

- **Nome e título** (o título aparece em minúsculas embaixo do nome)
- **Foto de perfil** (`foto`): o círculo do topo. Usa `img/alexsandro-filho-perfil-2026-*.webp` em 3 tamanhos. Sem foto, aparecem as iniciais.
- **Perfis:** em cada canal, preencha `instagram`, `tiktok` e `youtube`. Pode ser só o `@perfil` ou o link completo. O que ficar vazio aparece como "em breve".
- **Canais:** a ordem da lista é a ordem do site. Dá para trocar o nome e a cor de cada um.
- **Posts do X:** em `postsX`, coloque cada post que deve aparecer na seção "No X" (o link em `url`; `texto` e `data` aparecem enquanto o X carrega). Com a lista vazia, a seção some.
- **Biografia:** em `sobre`, cada item da lista é um parágrafo. Em `ficha` fica a ficha técnica ao lado do texto (nome, formação, nascimento e local).
- **Google e redes sociais** (`seo`): título, descrição, dados da pessoa e a **imagem destacada** 16:9 (1200 × 675), que aparece no Google e quando o link é compartilhado. Para mostrar ela também na Biografia, use `mostrarNoSite: true`.

Depois de editar, rode:

```bash
node scripts/build.mjs
```

O script (Node.js 18+, sem instalar nada) escreve o conteúdo direto no `index.html`: título e metadados, dados estruturados, canais e Sobre. Ele também atualiza o `sitemap.xml` e avisa se alguma imagem não existir. Para só conferir se está tudo em dia, rode `node scripts/build.mjs --check`.

Se esquecer de rodar, o site continua mostrando a mudança, porque o navegador monta o conteúdo a partir do `config.js`. Mas o Google e o compartilhamento no WhatsApp leem o `index.html`, então rode o script antes de publicar.

## Arquivos

- `index.html`: a página. As partes entre `<!--gerar:...-->` são escritas pelo build: não edite à mão.
- `js/config.js`: o conteúdo. `js/render.js`: monta o HTML (usado pelo build e pelo navegador). `js/site.js`: menu, animações e efeitos.
- `css/style.css`: o visual. `fonts/`: Sora e Inter, hospedadas no próprio site (licença SIL Open Font License 1.1).
- `img/`: fotos em WebP (e a destacada também em JPG, para WhatsApp e Facebook) e ícones.
- `favicon.ico`, `apple-touch-icon.png`, `site.webmanifest`: ícones do navegador e do celular.
- `robots.txt` e `sitemap.xml`: orientam o Google.
- `CNAME`: o domínio alexsandrofilho.com, usado pelo GitHub Pages. Não apague.

## Publicação

O site é publicado pelo GitHub Pages a partir da branch `main`. Toda mudança enviada para `main` vai para o ar em poucos minutos.
