# StudyBot — website com animações

Site estático do StudyBot feito com HTML, CSS e JavaScript. Não precisa de Java nem de instalar dependências.

## Ficheiros

- `index.html` — estrutura e conteúdo da página.
- `style.css` — layout, cores, animações e responsividade.
- `script.js` — efeito de escrita, animações ao fazer scroll, menu mobile, copiar comandos e ligação opcional ao painel live.
- `study-pattern.svg` — padrão discreto de ícones de estudo usado no fundo da apresentação.

## Animações incluídas

- Título com efeito de máquina de escrever: **Foca → Trabalha → Estuda**, com cursor amarelo a piscar.
- Padrão de estudo discreto no fundo da apresentação.
- Cartão da sessão e etiquetas flutuantes.
- Barra de progresso que se preenche quando o cartão aparece.
- Secções e cartões que entram suavemente ao fazer scroll.
- Estados de foco/hover em cartões e comandos.
- Respeito pela preferência `prefers-reduced-motion` do sistema.

## Testar localmente

1. Extrai todos os ficheiros do ZIP para a mesma pasta.
2. Abre `index.html` no Chrome, Edge ou Firefox.
3. Mantém `style.css`, `script.js` e `study-pattern.svg` junto do `index.html`.

## Publicar no GitHub Pages

1. Abre o repositório `polar079/studybot-site`.
2. Envia os quatro ficheiros (`index.html`, `style.css`, `script.js`, `study-pattern.svg`) para a raiz do repositório, substituindo os anteriores.
3. Faz `Commit changes`.
4. Em `Settings` → `Pages`, confirma que a branch principal está publicada a partir de `/(root)`.
5. Abre `https://polar079.github.io/studybot-site/`. Se vires a versão antiga, atualiza com `Ctrl + F5`.

## Painel Live

A interface está pronta para receber dados, mas as estatísticas ficam como `—` enquanto não existir um endpoint público. Não coloques o token do Discord no HTML, CSS ou JavaScript público.

A resposta JSON esperada pelo painel é:

```json
{
  "bot_online": true,
  "active_study_sessions": 2,
  "sessions_today": 14,
  "servers": 5,
  "updated_at": "2026-11-28T20:00:00Z"
}
```

## Convite

O botão de convite usa o ID de aplicação fornecido: `1573718790154494053`.
