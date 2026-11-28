'use strict';

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const toast = document.querySelector('.toast');
const copyButton = document.querySelector('.copy-commands');
const yearElement = document.querySelector('#year');

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

// Menu de navegação para ecrãs pequenos.
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
    });
  });
}

// Copiar os comandos reais que existem atualmente no bot.
if (copyButton) {
  copyButton.addEventListener('click', async () => {
    const commands = '!ping\n!ajuda\n!dica';
    try {
      await navigator.clipboard.writeText(commands);
      showToast('Comandos copiados!');
    } catch (error) {
      showToast('Comandos: !ping · !ajuda · !dica');
    }
  });
}

if (yearElement) yearElement.textContent = String(new Date().getFullYear());

/*
 * Ligação opcional ao estado real do Discord bot.
 * Mantém o endpoint vazio até existir uma API pública segura.
 * NUNCA coloques o token do Discord no HTML, CSS ou JavaScript do site.
 *
 * Exemplo de resposta JSON esperada:
 * {
 *   "bot_online": true,
 *   "active_study_sessions": 2,
 *   "sessions_today": 14,
 *   "servers": 5,
 *   "updated_at": "2026-11-28T20:00:00Z"
 * }
 */
const STATUS_ENDPOINT = window.STUDYBOT_STATUS_URL || '';

function formatNumber(value) {
  return new Intl.NumberFormat('pt-PT').format(value);
}

function updateText(id, value) {
  const element = document.getElementById(id);
  if (element && value !== undefined && value !== null) {
    element.textContent = formatNumber(value);
  }
}

function setBotConnection(state, message) {
  const status = document.getElementById('connection-status');
  const label = document.getElementById('connection-label');
  const badge = document.getElementById('bot-state-label');
  const updated = document.getElementById('updated-label');
  const activeNote = document.getElementById('active-sessions-note');

  if (status) status.dataset.state = state;
  if (label) {
    label.textContent = state === 'online' ? 'StudyBot online' :
      state === 'offline' ? 'StudyBot offline' : 'À espera de ligação';
  }
  if (badge) badge.textContent = state === 'online' ? 'BOT ONLINE' :
    state === 'offline' ? 'BOT OFFLINE' : 'A LIGAR';
  if (updated && message) updated.textContent = message;
  if (activeNote && state === 'online') activeNote.textContent = 'Atualizado com dados enviados pelo bot';
}

async function loadLiveStatus() {
  if (!STATUS_ENDPOINT) {
    // Não inventar dados enquanto a API ainda não estiver ligada.
    setBotConnection('waiting', 'O painel está pronto. Falta ligar a API do StudyBot.');
    return;
  }

  try {
    const response = await fetch(STATUS_ENDPOINT, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Pedido falhou: ${response.status}`);
    const data = await response.json();

    updateText('active-sessions', data.active_study_sessions);
    updateText('sessions-today', data.sessions_today);
    updateText('server-count', data.servers);

    const isOnline = Boolean(data.bot_online);
    const updatedAt = data.updated_at ? new Date(data.updated_at) : new Date();
    const timeLabel = Number.isNaN(updatedAt.getTime())
      ? 'Dados recebidos agora'
      : `Atualizado às ${updatedAt.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })}`;

    setBotConnection(isOnline ? 'online' : 'offline', timeLabel);
  } catch (error) {
    setBotConnection('offline', 'Não foi possível obter dados da API do StudyBot.');
  }
}

loadLiveStatus();
if (STATUS_ENDPOINT) window.setInterval(loadLiveStatus, 30000);
