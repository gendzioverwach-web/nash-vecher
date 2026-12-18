import { invitation as config } from './invitation.js?v=uni-02';
import { FLOWER_EXCLUSIVE_OPTIONS, FLOWER_ITEMS } from './flowers-art.js';

export const LATER = 'Договоримся позже';
export const DATE_FLEX = 'Договоримся о дате в переписке';
export const FLEXIBLE = 'Выбирай сам';
export const OWN_MOVIE = 'У меня есть фильм';
export const REWARDS = {
  bueno: 'Kinder Bueno',
  other: 'Хочу другую сладость',
  surprise: 'Удиви меня',
  decline: 'Отказаться от награды',
};
export const localDate = value => new Date(value + 'T12:00:00Z');

const INVITE_STORAGE_KEY = 'nash-vecher:universal:invite-token';
const GAS_STORAGE_KEY = 'nash-vecher:universal:gas-url';
const TAG_STORAGE_KEY = 'nash-vecher:universal:invite-tag';
let mockFailedOnce = false;

export function generateRequestId(now = localNow()) {
  const mmdd = (now.date || '0000-00-00').slice(5).replace('-', '');
  let suffix = '';
  if (globalThis.crypto?.getRandomValues) {
    const buf = new Uint8Array(4);
    globalThis.crypto.getRandomValues(buf);
    suffix = Array.from(buf, b => b.toString(16).padStart(2, '0')).join('').toUpperCase().slice(0, 6);
  } else {
    suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  }
  return `NV-${mmdd}-${suffix}`;
}

export function localNow(now = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: config.schedule.timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });
  const parts = Object.fromEntries(formatter.formatToParts(now).map(({ type, value }) => [type, value]));
  return { date: parts.year + '-' + parts.month + '-' + parts.day, time: parts.hour + ':' + parts.minute };
}

function addDaysIso(isoDate, days) {
  const d = localDate(isoDate);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function scheduleWindow(now = localNow()) {
  const days = Math.max(1, Number(config.schedule.windowDays) || 14);
  const firstDate = addDaysIso(now.date, 1);
  const lastDate = addDaysIso(now.date, days);
  return { today: now.date, firstDate, lastDate };
}

export function allowedDate(date, now = localNow()) {
  const { unavailableDates = [] } = config.schedule;
  const { firstDate, lastDate } = scheduleWindow(now);
  return Boolean(date && date >= firstDate && date <= lastDate &&
    date > now.date && !unavailableDates.includes(date));
}

export function hasAvailableDates(now = localNow()) {
  const { firstDate, lastDate } = scheduleWindow(now);
  const start = localDate(firstDate);
  const end = localDate(lastDate);
  for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    if (allowedDate(d.toISOString().slice(0, 10), now)) return true;
  }
  return false;
}

export function timeSlots(date) {
  if (!date || date === DATE_FLEX) return [];
  const { firstHour, lastHour } = config.schedule;
  return Array.from({ length: lastHour - firstHour + 1 }, (_, index) =>
    String(firstHour + index).padStart(2, '0') + ':00');
}

export function allowedTime(date, time, now = localNow()) {
  if (date === DATE_FLEX) return time === LATER;
  return allowedDate(date, now) && (time === LATER || timeSlots(date).includes(time));
}

export function gameResult(state) {
  if (state.answer === null) return 'Игра пропущена';
  return config.game.statements[state.answer]?.lie ? 'Угадала ложь' : 'Не угадала ложь';
}

export function rewardLabel(state) {
  if (!config.game.statements[state.answer]?.lie) return '';
  switch (state.rewardChoice) {
    case 'bueno': return REWARDS.bueno;
    case 'other': return state.rewardText.trim();
    case 'surprise': return 'Сюрприз на выбор автора';
    default: return '';
  }
}

export function flowersPayload(state) {
  if (state.flowersChoice === 'taste') {
    return { flowersMode: 'taste', selectedFlowers: [], customFlowerText: '' };
  }
  if (state.flowersChoice === 'none') {
    return { flowersMode: 'none', selectedFlowers: [], customFlowerText: '' };
  }
  const picked = (state.selectedFlowers ?? [])
    .map(id => FLOWER_ITEMS.find(item => item.id === id)?.label)
    .filter(Boolean);
  const custom = (state.flowersText ?? '').trim();
  if (picked.length > 0 || custom) {
    return { flowersMode: 'picked', selectedFlowers: picked, customFlowerText: custom };
  }
  return { flowersMode: 'skipped', selectedFlowers: [], customFlowerText: '' };
}

export function flowerLabel(state) {
  if (state.flowersChoice) {
    return FLOWER_EXCLUSIVE_OPTIONS.find(item => item.id === state.flowersChoice)?.label ?? '';
  }
  const { selectedFlowers, customFlowerText } = flowersPayload(state);
  const parts = [...selectedFlowers];
  if (customFlowerText) parts.push('Свой вариант: ' + customFlowerText);
  return parts.join(', ');
}

function detailLabel(activity, state) {
  const detail = state.details?.[activity.id] || '';
  const idea = (state.ideas?.[activity.id] ?? (activity.id === 'cinema' ? state.movieTitle : '') ?? '').trim();
  if (detail && idea) return `${detail} · ${idea}`;
  return detail || idea;
}

export function formatDate(date, options = { day: 'numeric', month: 'long' }) {
  if (!date) return '';
  const parsed = localDate(date);
  if (Number.isNaN(parsed.getTime())) return '';
  return new Intl.DateTimeFormat('ru-RU', { ...options, timeZone: 'UTC' }).format(parsed);
}

export function planRows(state) {
  const activities = config.activities.filter(activity => state.selected.includes(activity.id));
  const dateDisplay = !state.date
    ? ''
    : state.date === DATE_FLEX
      ? DATE_FLEX
      : formatDate(state.date, { day: 'numeric', month: 'long', year: 'numeric' });
  return [
    ['Город', config.city],
    ['Дата', dateDisplay],
    ['Время', !state.time ? '' : state.time === LATER ? LATER : state.time + ' (мск)'],
    ['Активности', activities.map(activity => activity.label).join(' · ')],
    ['Свой вариант', state.selected.includes('custom') ? state.custom.trim() : ''],
    ['Уточнения', activities.filter(activity => activity.id !== 'custom')
      .map(activity => {
        const text = detailLabel(activity, state);
        return text ? activity.label + ' — ' + text : '';
      })
      .filter(Boolean)
      .join('\n')],
    ['Пожелания', state.notes.trim()],
    ['Награда', rewardLabel(state)],
  ].filter(([, value]) => value);
}

export function planText(rows) {
  return rows.map(([label, value]) => label + ': ' + value).join('\n');
}

function extractSessionParam(paramName, storageKey) {
  try {
    const url = new URL(globalThis.location.href);
    let value = url.searchParams.get(paramName) || '';
    if (!value && url.hash) {
      const hashParams = new URLSearchParams(url.hash.replace(/^#/, ''));
      value = hashParams.get(paramName) || '';
    }
    if (value) {
      sessionStorage.setItem(storageKey, value);
      url.searchParams.delete(paramName);
      if (url.hash.includes(paramName + '=')) url.hash = '';
      globalThis.history?.replaceState?.(null, '', url.pathname + url.search + url.hash);
      return value;
    }
    return sessionStorage.getItem(storageKey) || '';
  } catch {
    return '';
  }
}

export function extractInviteToken() {
  return extractSessionParam('invite', INVITE_STORAGE_KEY);
}

export function extractGasUrl() {
  return extractSessionParam('gas', GAS_STORAGE_KEY);
}

export function extractInviteTag() {
  return extractSessionParam('tag', TAG_STORAGE_KEY);
}

async function blobToBase64(blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = '';
  const chunk = 0x2000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export function workerPayload(state) {
  const activities = config.activities.filter(activity => state.selected.includes(activity.id));
  const details = [];
  if (state.selected.includes('custom') && state.custom.trim()) {
    details.push('Свой вариант — ' + state.custom.trim());
  }
  for (const activity of activities) {
    if (activity.id === 'custom') continue;
    const text = detailLabel(activity, state);
    if (text) {
      details.push(activity.label + ' — ' + text);
    }
  }
  const { flowersMode, selectedFlowers, customFlowerText } = flowersPayload(state);
  const tag = extractInviteTag();
  return {
    submissionId: state.submissionId,
    recipient: tag ? `Наш вечер · ${tag}` : 'Наш вечер',
    date: state.date,
    time: state.time,
    activities: activities.map(activity => activity.label),
    details,
    flowersMode,
    selectedFlowers,
    customFlowerText,
    reward: rewardLabel(state),
    notes: state.notes.trim(),
  };
}

export function isLocalMockEnabled() {
  const host = globalThis.location?.hostname ?? '';
  const hasInvite = Boolean(extractInviteToken());
  const mockParam = new URLSearchParams(globalThis.location?.search ?? '').get('mockSend');
  return Boolean((mockParam || !hasInvite) && config.delivery?.localMock &&
    ['127.0.0.1', 'localhost', ''].includes(host));
}

export async function sendPlan(state, ticketBlob, request = fetch) {
  const mode = new URLSearchParams(globalThis.location?.search ?? '').get('mockSend');
  if (isLocalMockEnabled()) {
    await new Promise(resolve => setTimeout(resolve, 350));
    if (mode === 'error') {
      throw new Error('Имитация ошибки отправки. Можно повторить отправку или скопировать план.');
    }
    if (mode === 'error-once' && !mockFailedOnce) {
      mockFailedOnce = true;
      throw new Error('Имитация сбоя на первой попытке. Попробуй отправить план еще раз.');
    }
    return { mocked: true, payload: workerPayload(state) };
  }

  const inviteToken = extractInviteToken();
  const gasUrl = extractGasUrl();
  const targetUrl = (gasUrl && gasUrl.startsWith('https://')) ? gasUrl : config.delivery?.workerUrl;
  if (!targetUrl || !inviteToken) {
    throw new Error('Отправка не настроена или отсутствует персональная ссылка. План можно скопировать.');
  }
  if (navigator.onLine === false) throw new Error('Нет подключения к интернету.');
  if (!(ticketBlob instanceof Blob)) throw new Error('Не удалось подготовить PNG билета.');

  const isGasProxy = targetUrl.includes('script.google.com/');
  const fetchOptions = isGasProxy
    ? {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          inviteToken,
          plan: workerPayload(state),
          ticketBase64: await blobToBase64(ticketBlob),
        }),
      }
    : (() => {
        const form = new FormData();
        form.append('plan', JSON.stringify(workerPayload(state)));
        form.append('ticket', ticketBlob, `ticket-${state.date || 'plan'}.png`);
        return {
          method: 'POST',
          headers: { 'X-Invite-Token': inviteToken },
          body: form,
        };
      })();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await request(targetUrl, {
      ...fetchOptions,
      signal: controller.signal,
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || result?.ok !== true) {
      if (response.status === 504 || result?.uncertain) {
        throw new Error('Ответ сервиса не получен вовремя. Можно скопировать план или попробовать чуть позже.');
      }
      const hostLabel = new URL(targetUrl, globalThis.location?.href || 'http://localhost').host;
      throw new Error(result?.error || `Сервис (${hostLabel}) не принял план (HTTP ${response.status}). Можно повторить отправку или скопировать его.`);
    }
    return { mocked: false, duplicate: Boolean(result.duplicate), messageId: result.messageId ?? null };
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Ответ сервиса не получен вовремя. Проверь связь перед повторной отправкой.');
    }
    if (error instanceof TypeError || error instanceof SyntaxError) {
      throw new Error('Не удалось связаться с сервисом отправки. Можно скопировать план или попробовать снова.');
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
