# Portfólio TI — Tiago Pereira | V4.0 Prisma

Hero cinematográfico adaptado do componente fornecido. Mantém o projeto Vite/React, contatos, endereço GitHub Pages e demo estática original.

## Atualizar
Extraia o ZIP sobre a pasta original `C:\Users\Tiago\Desktop\portfolio-ti-v2`. Preserve `.git` e `.github`. O ZIP não inclui node_modules nem package-lock.json atualizado: o npm não estava acessível no ambiente de edição. Execute **npm install** (não npm ci) primeiro, para atualizar seu package-lock.json existente.

```powershell
npm install
npm run typecheck
npm run dev
```

Confira o vídeo, navegação, contatos e demo. Encerre com Ctrl+C e execute:

```powershell
npm run build
git status
git add .
git commit -m "Adiciona hero cinematografico Prisma ao portfolio"
git push origin main
```

## Estrutura
- `src/components/ui/prisma-hero.tsx`: componente TSX reutilizável, com animações Framer Motion e ícones Lucide.
- `src/main.jsx`: integração do hero; o restante do portfólio permanece em JSX.
- `src/style.css`: CSS original + Tailwind e estilos isolados do hero.
- `tailwind.config.cjs`, `postcss.config.cjs`, `tsconfig.json`, `vite.config.js`: configurações para Tailwind 3, TypeScript e alias `@/`.
- `public/pdv-docs-demo`: demo preservada.

O caminho `src/components/ui` (alias `@/components/ui`) segue a convenção shadcn e facilita separar componentes reutilizáveis. Não é necessário executar a CLI shadcn para este componente, que não utiliza componentes shadcn externos. Caso queira adicionar componentes shadcn depois, inicialize a CLI no projeto e revise as alterações propostas antes de aplicá-las, pois o projeto usa Tailwind 3 e CSS próprio.

O vídeo usa o endereço CloudFront fornecido. Se não carregar, a imagem local do portfólio é exibida; o usuário pode pausar o vídeo. Preferências de movimento reduzido desativam o vídeo e animações de entrada. A reprodução do vídeo remoto e o build real não foram verificados devido à indisponibilidade de acesso de rede. Confirme autorização para uso público do vídeo antes de publicar; substitua por arquivo próprio em `public/assets/` se necessário.

A publicação deve usar o mesmo repositório e `base: './'`. Não publique credenciais ou informações corporativas. O número profissional de WhatsApp fica público no código do site, como na V3.
