# Portfólio — João Gabriel

Site de portfólio profissional, estático (HTML, CSS e JavaScript puros), sem etapa de build.

## Recursos

- Seções: início, sobre, habilidades, projetos, experiência/formação e contato
- Tema claro e escuro (lembra a escolha do visitante)
- Layout responsivo com menu para celular
- Animações suaves que respeitam "reduzir movimento"
- Todo o conteúdo em um único arquivo: [`content.js`](content.js)

## Como editar

1. Abra `content.js` e troque os itens marcados com `TODO` pelos seus dados.
2. Para usar uma foto, coloque-a em `assets/` (ex.: `assets/foto.jpg`) e preencha `photo`.
3. Para o botão de currículo, coloque o PDF em `assets/` e preencha `resume`.

## Rodar localmente

Abra `index.html` no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## Publicar no GitHub Pages

O workflow `.github/workflows/deploy.yml` publica o site a cada push na `main`.
Uma única vez, em **Settings → Pages**, escolha **Source: GitHub Actions**.
O site ficará em `https://gabrielpsn.github.io/my_portifolio/`.
