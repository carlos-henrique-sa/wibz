# Wibz

Site institucional one-page da **Wibz**, unindo desenvolvimento web e preservação de poder de compra em uma única página estática.

## Rodar localmente

O projeto não tem build nem dependências. Basta servir a pasta:

```bash
python3 -m http.server 4173
```

Depois abra `http://localhost:4173/`.

Também funciona abrindo `index.html` diretamente no navegador, embora um servidor local reproduza melhor o comportamento de produção.

## Stack

- HTML5 semântico
- CSS moderno (custom properties, grid, `clamp`, `aspect-ratio`, `:focus-visible`)
- JavaScript puro, sem frameworks
- Fontes self-hosted: Plus Jakarta Sans + JetBrains Mono (arquivos variáveis em `fonts/`)

A opção por CSS próprio em vez de Tailwind foi intencional: o site não precisa de runtime, build ou dependências para carregar rápido.

## Estrutura

```text
.
├── index.html          # conteúdo, SEO, acessibilidade e estrutura
├── css/style.css       # design tokens, layout e componentes
├── js/main.js          # interações, filtro, modal, contato e configuração
├── fonts/              # fontes variáveis self-hosted + licenças OFL
├── img/
│   ├── favicon.svg
│   ├── og.svg          # fonte editável da imagem Open Graph
│   └── og.png          # imagem 1200×630 usada nas meta tags
├── robots.txt
└── sitemap.xml
```

## Personalizar

### Contato

Todos os links de WhatsApp e e-mail são preenchidos a partir de `CONTACT`, no topo de `js/main.js`:

```js
const CONTACT = {
  whatsapp: "5548999999999",
  whatsappDisplay: "+55 48 99999-9999",
  email: "contato@wibz.com.br"
};
```

Troque o número pelo formato internacional, sem símbolos: `55` + DDD + número.

O formulário não usa backend. Ao enviar, ele monta a mensagem e abre o WhatsApp com o texto pronto. Nenhum dado é armazenado.

### Domínio, SEO e redes

- Atualize `canonical`, `og:url`, `og:image` e `twitter:image` em `index.html` com o domínio real.
- Atualize também `robots.txt` e `sitemap.xml`.
- Atualize os links de GitHub, X/Twitter e LinkedIn no footer.
- Se quiser outra imagem de compartilhamento, edite `img/og.svg` e gere novamente `img/og.png` em 1200×630.

### Projetos

Os quatro cards usam projetos demonstrativos. Para trocar:

1. Edite o conteúdo dos cards em `index.html`.
2. Atualize os detalhes do modal no objeto `PROJECTS`, em `js/main.js`.
3. Ajuste o filtro pelos atributos `data-category="sites"` ou `data-category="systems"`.

## Recursos implementados

- Navbar fixa com blur, menu mobile acessível e seção ativa destacada
- Scroll suave respeitando `prefers-reduced-motion`
- Filtro funcional do portfólio com contador e `aria-pressed`
- Modal de projeto com foco nativo do `<dialog>` e fechamento por ESC/backdrop
- Placeholder do formulário dinâmico por assunto
- Pré-preenchimento de mensagem ao solicitar um projeto similar
- Validação nativa do formulário + envio via WhatsApp
- Micro-interações de 200 ms, foco visível e contraste adequado
- Meta tags Open Graph/Twitter, JSON-LD e hierarquia de headings
- CSS e JS sem dependências de produção
