# alexsandrofilho.com

Site pessoal de Alexsandro Filho.

Página com o seu nome e as suas mídias sociais: **Esportes**, **IRL** e **Tech**, cada um com Instagram, TikTok e YouTube. É feito só em HTML, CSS e JavaScript: não precisa de banco de dados.

## Como editar

Tudo o que aparece no site fica em **`js/config.js`**:

- **Nome e título** (o título aparece em minúsculas embaixo do nome)
- **Foto:** coloque o arquivo na pasta `img/` (por exemplo `img/foto.jpg`) e escreva `foto: 'img/foto.jpg'`. Sem foto, aparecem as iniciais.
- **Perfis:** em cada canal, preencha `instagram`, `tiktok` e `youtube`. Pode ser só o `@perfil` ou o link completo. O que ficar vazio aparece como "em breve".
- **Canais:** a ordem da lista é a ordem do site. Dá para trocar o nome e a cor de cada um.
- **Sobre:** em `sobre`, cada item da lista é um parágrafo. Em `destaques` ficam os quadradinhos ao lado do texto.

## Publicação

O site é publicado pelo GitHub Pages a partir da branch `main`. Toda mudança enviada para `main` vai para o ar em poucos minutos.

## Google

- `robots.txt` e `sitemap.xml` avisam o Google sobre o site.
- No `index.html`, o bloco `application/ld+json` descreve quem você é e lista os seus perfis (`sameAs`). Ao criar um perfil novo, acrescente o link lá também.
