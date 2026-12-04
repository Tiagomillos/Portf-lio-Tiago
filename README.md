# Portfólio TI — Tiago Pereira

Portfólio React/Vite com uma demonstração estática e independente do PDV Docs, aberta em nova aba. A demo usa HTML, CSS e JavaScript e fica em `public/pdv-docs-demo/`. Não existe integração com o sistema original, autenticação real, coleta de credenciais nem acesso a dados corporativos. Os favoritos e o tema são armazenados localmente no navegador.

## Executar localmente

```bash
npm install
npm run dev
```

Abra a URL indicada no terminal. Para testar o build: `npm run build` e `npm run preview`.

## Publicar no GitHub Pages

Crie um repositório público chamado `portfolio` e envie o conteúdo desta pasta (incluindo `.github`). Em Settings > Pages > Build and deployment, selecione GitHub Actions. O workflow incluído faz o build e publica a pasta dist quando houver um push em main (também pode ser executado manualmente em Actions). Aguarde o status da execução na interface do GitHub.

Endereços previstos para o usuário Tiagomillos:
- https://tiagomillos.github.io/portfolio/
- https://tiagomillos.github.io/portfolio/pdv-docs-demo/

Os endereços só funcionarão depois de publicar com sucesso. O link da demo é relativo, então funciona também em outros nomes de repositório.

## Privacidade

A demo foi recriada com base em referências visuais, sem incorporar as capturas originais. Antes de publicar, confirme a autorização da empresa para divulgar o nome e a identidade visual do projeto. Não inclua o repositório interno, endereços privados, dados reais, credenciais ou procedimentos proprietários. Não adicione arquivos .env, dumps ou logs internos.
