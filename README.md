# StudyBot website

Site estático para GitHub Pages, feito com HTML, CSS e JavaScript.

## Ver localmente

Abre `index.html` num navegador. Não precisas de instalar Java nem um servidor para ver a página.

## Publicar no GitHub Pages

Substitui os ficheiros do repositório `polar079/studybot-site` por `index.html`, `style.css` e `script.js`. Mantém estes três ficheiros na raiz do repositório. Depois confirma que o GitHub Pages está configurado para publicar a partir da branch usada pelo projeto e da pasta `/ (root)`.

## Sobre o painel AO VIVO

A animação do título funciona diretamente no browser. Os números do painel não são inventados: ficam como `—` até existir uma API pública com dados reais do bot.

O JavaScript está preparado para consultar um endpoint JSON. Para o ativar, define `window.STUDYBOT_STATUS_URL` antes de carregar `script.js`. O endpoint deverá responder, por exemplo:

```json
{
  "bot_online": true,
  "active_study_sessions": 0,
  "sessions_today": 0,
  "servers": 1,
  "updated_at": "2026-11-28T20:00:00Z"
}
```

`active_study_sessions` e `sessions_today` só devem ser preenchidos quando o bot estiver realmente a registar sessões de estudo. Nunca coloques o token do Discord no frontend ou num repositório público.
