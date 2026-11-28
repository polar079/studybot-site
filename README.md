# StudyBot — website

Website estático do StudyBot, feito com HTML, CSS e JavaScript. Não precisa de Java nem de instalação de dependências.

## Ficheiros

- `index.html` — conteúdo e estrutura da página.
- `style.css` — identidade visual, layout e responsividade.
- `script.js` — menu mobile, copiar comandos e ligação opcional ao painel live.

## Testar no computador

1. Extrai a pasta do ZIP.
2. Abre `index.html` no Chrome, Edge ou Firefox.
3. Para editar, abre a pasta num editor de código, por exemplo VS Code.

## Publicar no GitHub Pages

1. Abre o repositório `polar079/studybot-site` no GitHub.
2. Entra em `Add file` → `Upload files`.
3. Envia os três ficheiros (`index.html`, `style.css`, `script.js`) para a raiz do repositório, substituindo os antigos.
4. Carrega em `Commit changes`.
5. Em `Settings` → `Pages`, confirma que está a publicar a branch principal a partir de `/(root)`.
6. Aguarda a publicação e abre `https://polar079.github.io/studybot-site/`. Se o browser mostrar a versão antiga, faz uma atualização forçada com `Ctrl + F5`.

## Painel ao vivo

A interface está pronta para apresentar dados reais, mas os números ficam como `—` até existir um endpoint público de API. O website é estático e não consegue ler diretamente o estado privado do bot Discord.

Quando a API estiver criada, define `window.STUDYBOT_STATUS_URL` antes de carregar `script.js`. O endpoint deve responder com JSON neste formato:

```json
{
  "bot_online": true,
  "active_study_sessions": 2,
  "sessions_today": 14,
  "servers": 5,
  "updated_at": "2026-11-28T20:00:00Z"
}
```

Não coloques o token do Discord no código do website nem num repositório público.

## Convite do bot

Os botões usam o ID de aplicação fornecido: `1573718790154494053`.
