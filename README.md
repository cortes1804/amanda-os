# Amanda OS

Portfólio profissional de **Amanda Eduarda Cortes**, Desenvolvedora de Software.
Uma interface inspirada em sistemas operacionais, com um terminal interativo que navega pelo portfólio.

**Acesse:** https://cortes1804.github.io/amanda-os/

## Tecnologias

- HTML5, CSS3 e JavaScript (sem frameworks)
- [Vite](https://vite.dev) para desenvolvimento e build
- GitHub Actions + GitHub Pages para publicação
- Fontes Inter e JetBrains Mono servidas localmente via `@fontsource-variable`

## Terminal

| Comando | Ação |
| --- | --- |
| `help` | lista os comandos |
| `whoami` | apresentação |
| `about`, `experience`, `skills`, `projects`, `education`, `contact` | navega até a seção |
| `ls` / `cd <seção>` | lista / navega pelas seções |
| `cv` | abre o currículo em PDF |
| `github`, `linkedin`, `email` | abre o destino |
| `clear` | limpa o terminal (também `Ctrl+L`) |

Histórico com `↑` `↓` e autocompletar com `Tab`.

## Estrutura

```
src/
├─ data/          # conteúdo (perfil, experiência, skills, projetos, formação)
├─ components/    # sidebar, terminal e seções
├─ utils/         # helpers de DOM, animações e scroll-spy
└─ styles/        # tokens, base, layout e componentes
public/           # currículo em PDF, favicon e imagem de compartilhamento
```

Todo o texto do site fica em `src/data/`: para atualizar o conteúdo, edite apenas esses arquivos.

## Rodando localmente

```bash
npm install
npm run dev       # http://localhost:5173/amanda-os/
npm run build     # gera dist/
npm run preview   # serve o build
```

## Publicação

Cada push na branch `main` dispara o workflow `.github/workflows/deploy.yml`, que gera o build e publica no GitHub Pages.
O `base` do Vite (`vite.config.js`) precisa ser igual ao nome do repositório (`/amanda-os/`).
