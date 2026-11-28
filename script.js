'use strict';

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const toast = document.querySelector('.toast');
const copyButton = document.querySelector('.copy-commands');
const rotatingWord = document.querySelector('#rotating-word');
const yearElement = document.querySelector('#year');

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

// Menu for smaller screens.
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });
  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
  }));
}

// Animated hero words, inspired by the reference clip.
if (rotatingWord && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const words = ['Focas', 'Estudas', 'Trabalhas'];
  let index = 0;
  window.setInterval(() => {
    rotatingWord.classList.add('is-changing');
    window.setTimeout(() => {
      index = (index + 1) % words.length;
      rotatingWord.textContent = words[index];
      rotatingWord.classList.remove('is-changing');
    }, 190);
  }, 2300);
}

if (copyButton) {
  copyButton.addEventListener('click', async () => {
    const commands = '!ping\n!ajuda\n!dica';
    try {
      await navigator.clipboard.writeText(commands);
      showToast('Comandos copiados!');
    } catch (error) {
      showToast('Copia indisponível. Comandos: !ping, !ajuda, !dica');
    }
  });
}

if (yearElement) yearElement.textContent = String(new Date().getFullYear());

/*
 * Dados reais ao vivo (opcional):
 * 1. Cria um endpoint público no teu bot, por exemplo https://api.teudominio.com/status.
 * 2. Define window.STUDYBOT_STATUS_URL antes deste script ou substitui a string abaixo.
 * 3. O endpoint deve devolver JSON com este formato:
 *    { "bot_online": true, "active_study_sessions": 12,
 *      "sessions_today": 48, "servers": 7, "updated_at": "2026-11-28T20:00:00Z" }
 * Não coloques o token do Discord neste ficheiro. O GitHub Pages é público.
 */
const STATUS_ENDPOINT = window.STUDYBOT_STATUS_URL || '';

function setStat(id, value) {
  const node = document.getElementById(id);
  if (node && value !== undefined && value !== null) node.textContent = new Intl.NumberFormat('pt-PT').format(value);
}

function setConnection(isOnline, message) {
  const chip = document.getElementById('connection-chip');
  const dot = document.getElementById('live-dot');
  const note = document.getElementById('live-footnote');
  const updated = document.getElementById('updated-label');
  const label = document.getElementById('live-label-text');
  if (chip) chip.textContent = isOnline ? 'BOT ONLINE' : 'A LIGAR';
  if (dot) {
    dot.style.background = isOnline ? 'var(--green)' : 'var(--gold)';
    dot.style.boxShadow = isOnline ? '0 0 0 4px rgba(114,214,160,.1), 0 0 15px rgba(114,214,160,.45)' : '';
  }
  if (label) label.textContent = isOnline ? 'AO VIVO' : 'PAINEL AO VIVO';
  if (note && isOnline) note.textContent = 'Atualizado com dados enviados pelo StudyBot.';
  if (updated && message) updated.textContent = message;
}

async function loadLiveStatus() {
  if (!STATUS_ENDPOINT) return; // Sem API, os números ficam como “—”; não inventamos estatísticas.
  try {
    const response = await fetch(STATUS_ENDPOINT, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    setStat('active-sessions', data.active_study_sessions);
    setStat('sessions-today', data.sessions_today);
    setStat('server-count', data.servers);
    const time = data.updated_at ? new Date(data.updated_at) : new Date();
    const timeText = Number.isNaN(time.getTime()) ? 'agora' : `Atualizado às ${time.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })}`;
    setConnection(Boolean(data.bot_online), timeText);
  } catch (error) {
    setConnection(false, 'Não foi possível obter dados do bot');
  }
}

loadLiveStatus();
if (STATUS_ENDPOINT) window.setInterval(loadLiveStatus, 30000);
