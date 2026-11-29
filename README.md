# Fernando Alves da Silva · Portfólio profissional

Portfólio de Fernando Silva, Senior BI Analyst com atuação em Data Engineering e Analytics Engineering. O site apresenta experiência profissional, formação, credenciais, competências técnicas e projetos de dados.

- Repositório previsto: [FASilva13/FASilva13.github.io](https://github.com/FASilva13/FASilva13.github.io)
- URL prevista: [fasilva13.github.io](https://fasilva13.github.io/)
- Idiomas: inglês em `/` e português do Brasil em `/pt-br/`

O site usa React, TypeScript, Vite, Tailwind CSS e Lucide. O tema escuro é padrão e a preferência de tema é armazenada no navegador. As fontes Inter e JetBrains Mono são servidas localmente.

## Desenvolvimento local

Use Node.js 24. Na raiz do projeto, execute no PowerShell:

```powershell
npm.cmd ci
npm.cmd run dev
```

Abra o endereço exibido pelo Vite. Use o seletor de idioma ou acesse `/pt-br/` para abrir a versão em português.

## Validação

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

O build gera `dist/index.html`, `dist/pt-br/index.html` e os assets estáticos. No preview, confira as duas entradas, os links, o carregamento das fontes e da captura do dashboard.

## Conteúdo e estrutura

| Arquivo ou diretório | Conteúdo |
| --- | --- |
| `src/content/profile.ts` | Perfil público, experiência, formação, currículos e contatos |
| `src/content/credentials.ts` | Credenciais verificáveis no Credly e cursos complementares |
| `src/content/skills.ts` | Competências profissionais e tecnologias em aprendizado |
| `src/content/projects.ts` | Projeto publicado, seis projetos planejados e links confirmados |
| `src/content/locales/` | Textos de interface, conteúdo profissional e detalhes dos projetos em EN e PT-BR |
| `src/components/` e `src/sections/` | Componentes compartilhados e seções |
| `src/styles/index.css` | Tokens de tema e layouts responsivos |

O projeto em destaque é o [E-commerce Data Pipeline](https://github.com/FASilva13/ecommerce-data). A captura do Looker Studio vem do repositório do projeto e mostra dados públicos de demonstração. Mantenha os fatos profissionais e os links alinhados entre os dois idiomas, conforme as diretrizes em [AGENTS.md](AGENTS.md).

## Currículos

Os currículos em português e inglês são mantidos no Google Docs, a fonte oficial. Os botões na Home e em Contato usam o link de exportação direta em PDF do idioma ativo, configurado em `src/content/profile.ts`. As alterações feitas no documento aparecem nos próximos downloads. Nenhum PDF é armazenado no repositório.

## GitHub Pages

O repositório previsto é um site de usuário do GitHub Pages. A base do Vite é `/`, e o workflow usa explicitamente essa base na compilação. Quando a publicação for autorizada, selecione **GitHub Actions** em **Settings → Pages** e acione manualmente **Deploy to GitHub Pages**. O workflow instala as dependências pelo lockfile, executa lint e build, prepara o artefato `dist/` e publica no ambiente `github-pages`. O evento de push não aciona este workflow.

Pré-renderização, sitemap, canonical e hreflang estão fora desta versão.
