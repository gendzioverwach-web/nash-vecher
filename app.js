import { invitation as config } from './invitation.js?v=20261218-5';
import {
  DATE_FLEX, FLEXIBLE, LATER, OWN_MOVIE, REWARDS, allowedDate, allowedTime,
  extractGasUrl, extractInviteToken, flowerLabel, formatDate, hasAvailableDates,
  isLocalMockEnabled, localDate, localNow, planRows, planText, sendPlan, timeSlots,
} from './model.js?v=20261218-5';
import { ticketCopy, ticketData, ticketImage } from './ticket.js?v=20261218-5';
import { activityArt, reducedMotion, watchActivities } from './activities.js';
import { FLOWER_EXCLUSIVE_OPTIONS, FLOWER_ITEMS, renderFlowerArt } from './flowers-art.js';

document.title = config.meta.title;
extractInviteToken();
extractGasUrl();

const TOTAL_SCREENS = 9;
const root = document.querySelector('#app');
const storageKey = 'date-project-01-yulia:' + config.guest + ':' + config.schedule.firstDate;

const makeSubmissionId = () => {
  if (globalThis.crypto?.randomUUID) return 'sub_' + globalThis.crypto.randomUUID().replace(/-/g, '').slice(0, 20);
  return 'sub_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
};

const freshState = () => ({
  screen: 1,
  opened: false,
  history: [],
  answer: null,
  selected: [],
  details: {},
  ideas: {},
  custom: '',
  notes: '',
  movieTitle: '',
  date: '',
  time: '',
  selectedFlowers: [],
  flowersChoice: '',
  flowersText: '',
  rewardChoice: '',
  rewardText: '',
  submissionId: makeSubmissionId(),
  ticket: null,
  mockSent: false,
});

let state = freshState();
let busy = false;
let ended = '';
let motionPaused = false;
let stopWatchingActivities = () => {};
let envelopeTimers = [];

try {
  const saved = JSON.parse(sessionStorage.getItem(storageKey));
  if (saved) state = { ...state, ...saved, ideas: saved.ideas || {} };
} catch { /* Storage may be disabled in an embedded browser. */ }

function persist() {
  try { sessionStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* In-memory state remains available. */ }
}

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

const title = (first, second) => `<h1 tabindex="-1">${first}${second ? '<br><em>' + second + '</em>' : ''}</h1>`;
const control = (label, action, kind = 'quiet') =>
  `<button type="button" class="control ${kind}" data-action="${action}">${escape(label)}</button>`;
const optionBtn = (label, action, value, selected, extra = '', showCheck = true) =>
  `<button type="button" class="option" data-action="${action}" data-value="${escape(value)}" aria-pressed="${selected}" ${extra}><span>${label}</span>${showCheck ? `<span class="check" aria-hidden="true"${selected ? '' : ' hidden'}>✓</span>` : ''}</button>`;
const endBtn = (label = 'Закрыть без ответа') => control(label, 'end');
const backBtn = () => control('Назад', 'back');
const primary = (label, action = 'next') => control(label, action, 'primary');
const messageEl = '<p class="message" id="message" role="status" aria-live="polite"></p>';
const copyFallback = '<label class="field copy-area" hidden>Выдели и скопируй весь план<textarea readonly></textarea></label>';

const cityPaths = `
  <g fill="none" stroke="#a89c87" stroke-linejoin="round" stroke-width="1">
    <path d="M0 72H320M0 82Q80 73 160 82T320 82M0 91Q80 83 160 91T320 91"/>
    <path d="M12 72V50L28 40L44 50V72M54 72V42H80V72M88 72V50H108V36L114 31L120 36V50H136V72M148 72V38L160 15L172 38V72M184 72V48H210V72M220 72V40C220 27 242 27 242 40V72M252 72V52H272V44L284 36L296 44V72"/>
  </g>
`;

function envelopeMarkup() {
  return `<div class="art${state.opened ? ' opened instant' : ''}" id="art">
    <svg aria-hidden="true" class="env-snow" viewBox="0 0 320 260">
      <g fill="#fff9ef" opacity=".85">
        <circle cx="34" cy="40" r="2" style="--sd:0s"/>
        <circle cx="96" cy="24" r="1.6" style="--sd:-1.2s"/>
        <circle cx="174" cy="34" r="1.9" style="--sd:-2.4s"/>
        <circle cx="242" cy="52" r="1.5" style="--sd:-3.6s"/>
        <circle cx="288" cy="96" r="1.8" style="--sd:-0.8s"/>
        <circle cx="52" cy="112" r="1.5" style="--sd:-2.9s"/>
      </g>
    </svg>
    <svg aria-hidden="true" class="city" viewBox="0 0 320 95">${cityPaths}</svg>
    <div aria-hidden="true" class="postmark">${escape(config.meta.postmarkCity)}<br><b>${escape(config.meta.postmarkStamp)}</b></div>
    <div aria-hidden="true" class="mail">
      <div class="envelope-back"></div>
      <div class="letter-sheet">
        <small>ДЛЯ ${escape(config.recipientGenitive)}</small>
        <em>${escape(config.envelopeNote)}</em>
        <i></i><i></i>
      </div>
      <svg class="front" preserveAspectRatio="none" viewBox="0 0 224 125">
        <path d="M0 0L112 67L224 0V125H0Z" fill="#e3d4be" stroke="#a89c87"/>
        <path d="M0 125L112 48L224 125Z" fill="#efe3d1" stroke="#a89c87"/>
      </svg>
      <svg class="flap" preserveAspectRatio="none" viewBox="0 0 224 95">
        <path d="M0 0H224L118 73Q112 77 106 73Z" fill="#d9c8af" stroke="#a89c87"/>
      </svg>
      <div class="seal">
        <svg viewBox="0 0 28 28"><path d="M14 23C-4 11 8 3 14 12C20 3 32 11 14 23Z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>
      </div>
    </div>
    <button type="button" aria-controls="letter motion-actions" aria-expanded="${state.opened}" aria-label="Открыть письмо" class="trigger" data-action="open-letter" id="trigger"${state.opened ? ' hidden' : ''}></button>
  </div>`;
}

function rowsMarkup(rows) {
  return '<dl class="rows">' + rows.map(([label, value]) => `<div class="row"${label === 'Награда' ? ' data-reward-row' : ''}><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('') + '</dl>';
}

function ticketV2RowsMarkup(rows) {
  return '<dl class="ticket-v2-rows">' + rows.map(([label, value]) => `<div class="ticket-v2-row"${label === 'Награда' ? ' data-reward-row' : ''}><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('') + '</dl>';
}

function ticketV2ArchSvg() {
  return `
    <svg class="ticket-v2-arch" viewBox="0 0 220 118" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tv2-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e2e2c"/>
          <stop offset="65%" stop-color="#3f5a55"/>
          <stop offset="100%" stop-color="#e9d9c6"/>
        </linearGradient>
      </defs>
      <path d="M 0 118 V 52 A 110 52 0 0 1 220 52 V 118 Z" fill="url(#tv2-sky)" stroke="#a89c87" stroke-width="1.2"/>
      <path d="M 38 34 A 7 7 0 1 0 46 42 A 5.5 5.5 0 1 1 38 34 Z" fill="#f3d299"/>
      <circle cx="88" cy="24" r="1.2" fill="#fff9ef" opacity="0.8"/>
      <circle cx="152" cy="28" r="1.4" fill="#fff9ef" opacity="0.85"/>
      <circle cx="182" cy="40" r="1.1" fill="#fff9ef" opacity="0.7"/>
      <path d="M 0 118 V 86 L 26 70 L 52 86 V 76 L 82 66 L 112 78 V 68 L 132 52 L 152 68 V 80 L 188 68 L 220 82 V 118 Z" fill="#213230" opacity="0.85"/>
      <rect x="64" y="84" width="5" height="8" fill="#f3d299" opacity="0.85"/>
      <rect x="74" y="84" width="5" height="8" fill="#f3d299" opacity="0.65"/>
      <rect x="166" y="86" width="5" height="8" fill="#f3d299" opacity="0.85"/>
      <circle cx="192" cy="88" r="14" fill="#f3d299" opacity="0.32"/>
      <circle cx="192" cy="88" r="3" fill="#fff4d6"/>
      <path d="M 0 108 Q 60 98 116 106 T 220 104 V 118 H 0 Z" fill="#fcf7ee" opacity="0.9"/>
      <path d="M 4 118 V 53 A 106 49 0 0 1 216 53 V 118" stroke="#e2bc9b" stroke-opacity="0.55" stroke-width="0.9"/>
    </svg>
  `;
}

function clockAngles(selectedTime) {
  if (!selectedTime || selectedTime === LATER) return { h: 17 * 30, m: 0, sky: '#faf5eb' };
  const [hourStr, minStr] = selectedTime.split(':');
  const hour = parseInt(hourStr, 10) || 17;
  const min = parseInt(minStr, 10) || 0;
  const h = ((hour % 12) + min / 60) * 30;
  const m = min * 6;
  const skyMap = { 17: '#fbf0e0', 18: '#f7e5d2', 19: '#efe0d5', 20: '#e5ddd8', 21: '#dce0df' };
  return { h, m, sky: skyMap[hour] || '#faf5eb' };
}

function clockArt() {
  const { h, m, sky } = clockAngles(state.time);
  const ticks = Array.from({ length: 12 }, (_, i) =>
    `<path d="M50 11V16" transform="rotate(${i * 30} 50 50)" stroke="#813d40" stroke-width="${i % 3 === 0 ? 1.8 : 1}"/>`
  ).join('');
  const caption = state.time
    ? (state.time === LATER ? 'Договоримся о времени в переписке' : `Начало в ${state.time} по Москве`)
    : 'Выбери удобное время начала';
  return `<div class="clock-wrap">
    <svg class="clock" viewBox="0 0 100 100" aria-hidden="true">
      <circle class="clock-face-sky" cx="50" cy="50" r="46" fill="${sky}" stroke="#a89c87" stroke-width="1.3"/>
      <circle cx="50" cy="50" r="41" fill="none" stroke="#cfc3b1"/>
      ${ticks}
      <g class="minute-hand" style="--m-angle:${m}deg"><path d="M50 54V18" stroke="#655c4e" stroke-width="1.6" stroke-linecap="round"/></g>
      <g class="hour-hand" style="--h-angle:${h}deg"><path d="M50 52V27" stroke="#813d40" stroke-width="3" stroke-linecap="round"/></g>
      <circle cx="50" cy="50" r="3.2" fill="#813d40"/>
    </svg>
    <div>
      <strong style="display:block;font-size:.95rem" data-clock-label>${escape(state.time || 'Выбери время')}</strong>
      <span class="micro" style="display:block;margin-top:2px" data-clock-caption>${escape(caption)}</span>
    </div>
  </div>`;
}

function renderCalendar() {
  const now = localNow();
  if (!hasAvailableDates(now)) {
    return `<div class="calendar-empty">
      <h2>Свободных окошек пока нет</h2>
      <p>Весь диапазон дат уже прошел — мы спокойно подберем удобный день лично в переписке.</p>
      <button type="button" class="control primary" data-action="date-flex">${escape(DATE_FLEX)}</button>
    </div>`;
  }

  const first = localDate(config.schedule.firstDate);
  const last = localDate(config.schedule.lastDate);
  const month = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), 1, 12));

  let html = `<div class="cal-legend" aria-hidden="true">
    <span class="cal-legend-item"><i class="cal-dot"></i>Доступно</span>
    <span class="cal-legend-item"><i class="cal-dot sel"></i>Выбрано</span>
    <span class="cal-legend-item"><i class="cal-dot off"></i>Недоступно</span>
  </div>`;

  for (; month <= last; month.setUTCMonth(month.getUTCMonth() + 1)) {
    const iso = month.toISOString().slice(0, 10);
    const blanks = '<span aria-hidden="true"></span>'.repeat((month.getUTCDay() + 6) % 7);
    const days = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 0)).getUTCDate();
    const dayButtons = Array.from({ length: days }, (_, index) => {
      const number = index + 1;
      const dayIso = iso.slice(0, 8) + String(number).padStart(2, '0');
      const ok = allowedDate(dayIso, now);
      const isToday = dayIso === now.date;
      const label = formatDate(dayIso, { weekday: 'long', day: 'numeric', month: 'long' }) +
        (isToday ? ' (сегодня, недоступно)' : ok ? ' (доступно)' : ' (недоступно)');
      return `<button class="day" type="button" data-action="date" data-value="${dayIso}"
        aria-label="${escape(label)}" aria-pressed="${state.date === dayIso}"
        ${isToday ? 'data-today="true"' : ''} ${ok ? '' : 'disabled'}>${number}</button>`;
    }).join('');
    const heading = formatDate(iso, { month: 'long', year: 'numeric' });
    html += `<div class="month"><h2>${escape(heading[0].toUpperCase() + heading.slice(1))}</h2><div class="calendar">` +
      ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(d => `<span class="weekday">${d}</span>`).join('') +
      blanks + dayButtons + '</div></div>';
  }
  return html;
}

function clearEnvelopeTimers() {
  envelopeTimers.forEach(clearTimeout);
  envelopeTimers = [];
}

function revealLetter(skip = false) {
  const art = root.querySelector('#art');
  const skipButton = root.querySelector('#skip-letter-btn');
  if (!art || (state.opened && !skip)) return;
  clearEnvelopeTimers();
  const instant = skip || reducedMotion();
  state.opened = true;
  persist();
  art.classList.toggle('instant', instant);
  art.classList.add('opened');
  const trigger = root.querySelector('#trigger');
  if (trigger) {
    trigger.setAttribute('aria-expanded', 'true');
    trigger.hidden = true;
  }
  const openBtn = root.querySelector('#open-letter-btn');
  if (openBtn) openBtn.hidden = true;

  const letter = root.querySelector('#letter');
  const actions = root.querySelector('#motion-actions');
  const showLetter = () => {
    if (!letter) return;
    letter.hidden = false;
    letter.classList.toggle('letter-reveal', !instant);
  };
  const showActions = () => {
    if (!actions) return;
    actions.hidden = false;
    actions.classList.toggle('letter-reveal', !instant);
    if (skipButton) skipButton.hidden = true;
    if (letter && root.contains(letter)) letter.focus({ preventScroll: true });
  };
  if (instant) {
    showLetter();
    showActions();
    return;
  }
  envelopeTimers.push(setTimeout(showLetter, 220), setTimeout(showActions, 520));
}

function needsDetails() {
  return state.selected.some(id => id !== 'custom');
}

function screenView(screenId) {
  switch (screenId) {
    case 1:
      return [
        'Наш план',
        `<p class="kicker eyebrow">${escape(config.meta.eyebrow)}</p>` +
          title(escape(config.guest) + ',', 'у меня есть план.') +
          envelopeMarkup() +
          `<button type="button" class="control secondary opening-cta" data-action="open-letter" id="open-letter-btn"${state.opened ? ' hidden' : ''}>Открой письмо</button>` +
          `<button type="button" class="control quiet" data-action="skip-letter" id="skip-letter-btn"${state.opened ? ' hidden' : ''}>Пропустить анимацию</button>` +
          `<section id="letter" class="letter-message" tabindex="-1"${state.opened ? '' : ' hidden'}>
            <small>Для тебя</small>
            <p>${escape(config.intro)}</p>
            <div class="signature">${escape(config.author)}</div>
          </section>`,
        `<div id="motion-actions" style="display:grid;gap:6px"${state.opened ? '' : ' hidden'}>
          ${primary('Спланируем свидание', 'next')}
        </div>${endBtn('Закрыть без ответа')}`,
      ];

    case 2: {
      const played = state.answer !== null;
      const won = Boolean(config.game.statements[state.answer]?.lie);
      const lieIdx = config.game.statements.findIndex(item => item.lie);
      const lieNum = '0' + (lieIdx + 1);
      const banner = !played
        ? `<p class="micro" style="margin:0 0 10px">Выбери факт, который кажется выдумкой.</p>`
        : `<div class="game-banner ${won ? 'is-win' : 'is-miss'}" role="status">${won ? '✓ Верно! Выдумка найдена' : `Почти! Выдумкой было № ${lieNum}`}</div>`;
      return [
        'Игра на интуицию',
        title('Две правды.', 'Одна ложь.') +
          `<p class="lead">${escape(config.game.intro)}</p>` +
          `<p class="prize">${escape(config.game.prizeLabel)}</p>` +
          banner +
          `<div class="options">` +
          config.game.statements.map((item, idx) => {
            const chosen = idx === state.answer;
            const isLie = Boolean(item.lie);
            let badge = '';
            let extraClass = '';
            if (played) {
              if (won && chosen) {
                badge = '<strong class="guess-tag is-win">✓ Твой выбор · Это выдумка</strong>';
              } else if (!won && chosen) {
                badge = '<strong class="guess-tag is-truth">Твой выбор · Это правда</strong>';
                extraClass = ' is-miss-choice';
              } else if (!won && isLie) {
                badge = '<strong class="guess-tag guess-lie">Правильный ответ · Ложь</strong>';
              } else {
                extraClass = ' is-muted';
              }
            }
            return `<button type="button" class="option${extraClass}" data-action="answer" data-value="${idx}" aria-pressed="${chosen}" ${played ? `aria-disabled="true" disabled data-correct="${isLie}"` : ''}>` +
              `<span class="option-text"><span><span class="number">0${idx + 1}</span>${escape(item.text)}</span>${badge ? `<span class="guess-tags">${badge}</span>` : ''}</span></button>`;
          }).join('') + `</div>` +
          (won ? `<div class="reward-stamp"><small>ВЫИГРЫШ</small><strong>+1</strong><span>Сладость на выбор</span><small>ЗАНЕСЕНО В ПРОТОКОЛ</small></div>` : '') +
          (played ? `<p class="notice" style="margin-top:14px" role="status">${escape(won ? config.game.winNotice : config.game.loseNotice)}</p>` : ''),
        (played ? primary('К выбору формата', 'next') : control('Пропустить игру', 'skip-game', 'primary') + control('Назад к письму', 'back')) + endBtn(),
      ];
    }

    case 3: {
      const paused = reducedMotion() || motionPaused;
      const pauseLabel = reducedMotion()
        ? 'Анимации отключены устройством'
        : (motionPaused ? '▶ Включить анимации' : '⏸ Пауза анимаций');
      return [
        'Выберем формат',
        title('Куда', 'пойдем?') +
          `<p class="lead">Выбирай все, что откликается — можно отметить сразу несколько идей.</p>` +
          `<div class="activity-toolbar">
            <button type="button" class="motion-pill" data-action="toggle-motion" aria-pressed="${paused}" ${reducedMotion() ? 'disabled' : ''}>${pauseLabel}</button>
            <span class="activity-count-pill" aria-live="polite">Выбрано: ${state.selected.length}</span>
          </div>` +
          `<div class="grid" data-direction="B" data-play="${!paused}">` +
          config.activities.map(act => {
            const picked = state.selected.includes(act.id);
            return `<button type="button" class="activity" data-action="activity" data-value="${act.id}" aria-pressed="${picked}" data-animated-card data-in-view="true">
              <span class="activity-badge" aria-hidden="true">✓</span>
              ${activityArt(act.id)}
              <span class="activity-label-wrap">
                <span class="activity-title">${escape(act.label)}</span>
                <span class="activity-sub">${escape(act.sub || '')}</span>
              </span>
            </button>`;
          }).join('') +
          `</div>` +
          (state.selected.includes('custom')
            ? `<label class="field">Твой вариант<input name="custom" maxlength="100" value="${escape(state.custom)}" placeholder="Например, книжный и кофе"></label>`
            : '') +
          messageEl,
        primary('Дальше') + backBtn() + endBtn(),
      ];
    }

    case 4:
      return [
        'Детали встречи',
        title('Маленькие', 'уточнения.') +
          config.activities.filter(a => state.selected.includes(a.id) && a.options.length).map(act => {
            const choices = act.options.map(det =>
              optionBtn(escape(det), 'detail', `${act.id}|${det}`, state.details[act.id] === det)
            ).join('');
            const ideaVal = state.ideas?.[act.id] || '';
            const hintHtml = act.hint ? `<p class="micro" style="margin:8px 0 0">${escape(act.hint)}</p>` : '';
            const ideaHtml = `<label class="field" style="margin-top:10px">Моя идея (необязательно)<input type="text" maxlength="160" data-idea-for="${act.id}" name="idea:${act.id}" placeholder="${escape(act.ideaPlaceholder || '')}" value="${escape(ideaVal)}"></label>`;
            return `<fieldset><legend class="kicker">${escape(act.label)}</legend><div class="options">${choices}</div>${hintHtml}${ideaHtml}</fieldset>`;
          }).join('') +
          `<label class="field">Может, есть что-то, чего особенно хочется?<textarea name="notes" maxlength="300" placeholder="Любые пожелания или любимые места">${escape(state.notes)}</textarea></label>`,
        primary('К выбору даты') + control('Пропустить уточнения', 'skip-details', 'secondary') + backBtn() + endBtn(),
      ];

    case 5: {
      const hasAvail = hasAvailableDates();
      return [
        'Когда удобно?',
        title('Найдем', 'свой день.') +
          `<p class="lead">Выбери любой удобный день — прошедшие даты и сегодня закрыты (МСК).</p>` +
          renderCalendar() +
          (hasAvail ? `<div class="readback">${rowsMarkup([['Выбрано', state.date ? formatDate(state.date, { weekday: 'short', day: 'numeric', month: 'long' }) : 'Пока не выбрано']])}</div>` : '') +
          messageEl,
        (hasAvail ? primary('Выбрать время') : '') + backBtn() + endBtn(),
      ];
    }

    case 6: {
      const timeHints = config.activities
        .filter(a => state.selected.includes(a.id) && a.hint)
        .map(a => `<p class="micro">${escape(a.label)}: ${escape(a.hint)}</p>`)
        .join('');
      return [
        'Во сколько?',
        title('Удобное время', 'начала встречи') +
          clockArt() +
          `<p class="lead">${escape(state.date && state.date !== DATE_FLEX ? formatDate(state.date, { weekday: 'long', day: 'numeric', month: 'long' }) : 'Дата уточнится в переписке')}</p>` +
          (state.date === DATE_FLEX
            ? `<p class="lead">Дата не фиксирована — выбери «Договоримся позже».</p>`
            : `<div class="grid">${timeSlots(state.date).map(t => optionBtn(t, 'time', t, state.time === t, allowedTime(state.date, t) ? '' : 'disabled', false)).join('')}</div>`) +
          `<div class="options" style="margin-top:9px">${optionBtn(LATER, 'time', LATER, state.time === LATER)}</div>` +
          `<p class="micro">${escape(config.schedule.timeNote)}</p>${timeHints}${messageEl}`,
        primary('Дальше') + backBtn() + endBtn(),
      ];
    }

    case 7: {
      const flowerSummaryText = flowerLabel(state);
      const ribbon = flowerSummaryText
        ? `<div class="flowers-ribbon" role="status"><span>Выбрано: <strong>${escape(flowerSummaryText)}</strong></span></div>`
        : '';
      return [
        config.flowers.kicker,
        title(escape(config.flowers.titleFirst), escape(config.flowers.titleSecond)) +
          `<p class="lead">${escape(config.flowers.intro)}</p>` +
          ribbon +
          `<div class="flowers-grid">` +
          FLOWER_ITEMS.map(item => {
            const sel = state.selectedFlowers.includes(item.id);
            return `<button type="button" class="flower-card" data-action="flower-item" data-value="${item.id}" aria-pressed="${sel}">
              <span class="flower-check" aria-hidden="true">✓</span>
              ${renderFlowerArt(item)}
              <span class="flower-name">${escape(item.label)}</span>
              <span class="flower-mood">${escape(item.mood)}</span>
            </button>`;
          }).join('') +
          `</div>` +
          `<div class="flower-exclusives">` +
          FLOWER_EXCLUSIVE_OPTIONS.map(opt => {
            const sel = state.flowersChoice === opt.id;
            return `<button type="button" class="flower-excl" data-action="flower-choice" data-value="${opt.id}" aria-pressed="${sel}">
              ${opt.icon}
              <span class="flower-excl-text"><strong>${escape(opt.label)}</strong><span>${escape(opt.caption)}</span></span>
            </button>`;
          }).join('') +
          `</div>` +
          `<label class="field">${escape(config.flowers.inputLabel)}<input type="text" maxlength="100" name="flowersText" placeholder="${escape(config.flowers.inputPlaceholder)}" value="${escape(state.flowersText)}"></label>` +
          `<div class="flower-privacy">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>
            </svg>
            <span>${escape(config.flowers.privacyNote)}</span>
          </div>`,
        primary('Проверить план') + control(config.flowers.skipLabel, 'skip-flowers', 'secondary') + backBtn() + endBtn(),
      ];
    }

    case 8: {
      const won = Boolean(config.game.statements[state.answer]?.lie);
      const flowerSummaryText = flowerLabel(state);
      const flowerDisplay = flowerSummaryText || 'Шаг пропущен (не равно отказу)';
      const flowerNote = `<aside class="private-note-card" aria-label="Приватная заметка о цветах">
        <div class="private-note-head">
          <span class="private-badge">🔒 Цветы · только для Саши</span>
          <button type="button" class="inline-edit" data-action="edit-flowers">Изменить</button>
        </div>
        <p style="margin:0 0 4px"><strong>${escape(flowerDisplay)}</strong></p>
        <p class="micro" style="margin:0">Передастся лично Саше после подтверждения плана. В памятный билет не включается.</p>
      </aside>`;

      const rewardHtml = won
        ? `<fieldset><legend class="kicker">Сладкий бонус за победу</legend>
          <div class="options">${Object.entries(REWARDS).map(([k, l]) => optionBtn(escape(l), 'reward', k, state.rewardChoice === k)).join('')}</div>
          ${state.rewardChoice === 'other' ? `<label class="field">Какую сладость хочешь?<input type="text" maxlength="100" name="rewardText" value="${escape(state.rewardText)}" placeholder="Например, макаруны"></label>` : ''}</fieldset>`
        : '';

      return [
        'Проверим план',
        title('Кажется,', 'у нас есть план.') +
          `<p class="lead">Посмотри, какой вечер у нас сложился — если захочется, все можно поправить.</p>` +
          rowsMarkup(planRows(state)) +
          `<p class="micro" style="margin-bottom:14px">Точное место и доступность уточним в переписке.</p>` +
          flowerNote + rewardHtml +
          `<p class="consent">После нажатия «Договорились!» план и приватный ответ про цветы отправятся Саше, а у тебя откроется памятный билет.</p>` +
          messageEl + copyFallback,
        primary('Договорились!', 'submit') + backBtn() + endBtn('Выйти без ответа'),
      ];
    }

    case 9: {
      const copy = ticketCopy(config);
      const rows = state.ticket || planRows(state);
      const { date, time, blocks } = ticketData(rows);
      return [
        'Билет на встречу',
        `<div class="printer-scene">
          <div class="printer" aria-hidden="true"><span>У МЕНЯ ЕСТЬ ПЛАН</span><div class="slot"></div></div>
          <div class="print-wrap">
            <article class="ticket ticket-v2-paper" aria-label="Билет на встречу"><div class="ticket-v2-inner">
              <p class="ticket-v2-edition">${escape(copy.edition)}</p>
              ${ticketV2ArchSvg()}
              <h2 class="ticket-v2-title">Ты <em>&amp;</em> Я</h2>
              <p class="ticket-v2-subtitle">${escape(copy.subtitle)}</p>
              <div class="ticket-v2-flourish" aria-hidden="true">✦</div>
              <div class="ticket-v2-schedule"><div><span>КОГДА</span><strong>${escape(date)}</strong></div><div><span>ВО СКОЛЬКО</span><strong>${escape(time)}</strong></div></div>
              ${ticketV2RowsMarkup(blocks)}
              <div class="ticket-v2-perf" aria-hidden="true"></div>
              <div class="ticket-v2-footer"><div class="ticket-v2-seal ticket-seal" aria-hidden="true">&amp;</div><div>
                <p class="ticket-v2-quote">${escape(copy.quote)}</p>
                <p class="ticket-v2-sign">${escape(copy.author)}</p>
              </div></div>
              <p class="ticket-v2-details">${escape(copy.details)}</p>
            </div></article>
          </div>
        </div>` +
        (state.mockSent ? `<p class="notice" role="status">Локальный предпросмотр без персональной ссылки: отправка в Telegram имитирована.</p>` : '') +
        messageEl + copyFallback +
        `<p class="micro">Билет можно сохранить картинкой PNG. Личный ответ про цветы в билет не попадает.</p>`,
        primary('Скачать билет PNG', 'download') +
          control('Скопировать план', 'copy', 'secondary') +
          (navigator.share ? control('Поделиться', 'share', 'secondary') : '') +
          control('Изменить план', 'edit', 'quiet'),
      ];
    }

    default:
      return ['Наш план', '', ''];
  }
}

function notice(text, tone = '') {
  const box = root.querySelector('#message');
  if (!box) return;
  box.textContent = text;
  box.className = 'message' + (tone ? ' ' + tone : '');
}

function render(focusHeading = true) {
  clearEnvelopeTimers();
  stopWatchingActivities();
  stopWatchingActivities = () => {};

  if (!isLocalMockEnabled() && !extractInviteToken()) {
    root.innerHTML = `<article class="sheet"><header class="mast"><span class="kicker">Персональный доступ</span></header>` +
      title('Приглашение', 'по личной ссылке') +
      `<p class="lead">Эта страница открывается только по индивидуальной ссылке из приглашения.</p></article>`;
    if (focusHeading) root.querySelector('h1')?.focus({ preventScroll: true });
    return;
  }

  if (ended) {
    root.innerHTML = `<article class="sheet"><header class="mast"><span class="kicker">До встречи</span></header>` +
      title('Ничего', 'страшного') + `<p class="lead">${escape(ended)}</p>` +
      `<div class="actions">${primary('Вернуться к приглашению', 'restart')}</div></article>`;
    if (focusHeading) {
    globalThis.scrollTo?.({ top: 0, behavior: 'auto' });
    root.querySelector('h1')?.focus({ preventScroll: true });
  }
    return;
  }

  if (state.date && state.date !== DATE_FLEX && !allowedDate(state.date)) {
    state.date = '';
    state.time = '';
    persist();
  }
  if (state.time && !allowedTime(state.date, state.time)) {
    state.time = '';
    persist();
  }

  const [kickerLabel, bodyHtml, actionsHtml] = screenView(state.screen);
  const ratio = state.screen / TOTAL_SCREENS;
  const counter = String(state.screen).padStart(2, '0') + '/' + String(TOTAL_SCREENS).padStart(2, '0');
  const motionClass = reducedMotion() ? '' : ' motion-in';
  const ticketClass = state.screen === 9 ? ' screen-ticket' : '';
  root.innerHTML = `<article class="sheet${motionClass}${ticketClass}" data-screen="${state.screen}">` +
    `<header class="mast"><span class="kicker">${escape(kickerLabel)}</span><span class="numeral" aria-label="Шаг ${state.screen} из ${TOTAL_SCREENS}">${counter}</span></header>` +
    `<div class="track" aria-hidden="true"><span style="transform:scaleX(${ratio})"></span></div>` +
    bodyHtml +
    `<div class="actions">${actionsHtml}</div>` +
    `</article>`;

  if (state.screen === 3) {
    stopWatchingActivities = watchActivities(root.querySelector('.grid'), () => motionPaused);
  }

  if (focusHeading) {
    globalThis.scrollTo?.({ top: 0, behavior: 'auto' });
    root.querySelector('h1')?.focus({ preventScroll: true });
  }
}

function go(screen, record = true) {
  if (record && state.screen !== screen) state.history.push(state.screen);
  state.screen = screen;
  persist();
  render();
}

function stepForward(from) {
  if (from === 3) return needsDetails() ? 4 : 5;
  return Math.min(TOTAL_SCREENS, from + 1);
}

function showCopyArea(text) {
  const area = root.querySelector('.copy-area');
  if (!area) return;
  area.hidden = false;
  area.querySelector('textarea').value = text;
}

async function copyPlan(rows) {
  const text = planText(rows);
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      notice('План скопирован — можно просто вставить его в чат.', 'ok');
      return;
    } catch { /* Clipboard permission denied; fall back to manual selection. */ }
  }
  showCopyArea(text);
  notice('Скопируй текст из поля ниже.', 'error');
}

async function submit() {
  if (busy) return;
  if (!allowedTime(state.date, state.time)) {
    notice('Выбранный день или время уже неактуальны. Давай выберем заново.', 'error');
    go(5);
    return;
  }
  if (config.game.statements[state.answer]?.lie) {
    if (!state.rewardChoice) return notice('Выбери награду за угаданную ложь или откажись от нее.', 'error');
    if (state.rewardChoice === 'other' && !state.rewardText.trim()) {
      return notice('Напиши, какую сладость ты хочешь.', 'error');
    }
  }
  busy = true;
  const rows = planRows(state);
  const submitBtn = root.querySelector('[data-action="submit"]');
  if (submitBtn) submitBtn.disabled = true;
  notice('Собираем билет и отправляем план Саше…');

  try {
    const ticketBlob = await ticketImage(config, rows);
    const result = await sendPlan(state, ticketBlob);
    state.ticket = rows;
    state.mockSent = Boolean(result.mocked);
    go(9);
  } catch (error) {
    showCopyArea(planText(rows));
    notice(error.message, 'error');
  } finally {
    busy = false;
    const btn = root.querySelector('[data-action="submit"]');
    if (btn) btn.disabled = false;
  }
}

async function downloadTicket() {
  if (busy) return;
  busy = true;
  try {
    const blob = await ticketImage(config, state.ticket || planRows(state));
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'plan-ticket-' + (state.date || 'winter') + '.png';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notice('Билет сохранен в PNG.', 'ok');
  } catch (error) {
    notice(error.message || 'Не удалось сохранить билет.', 'error');
  } finally {
    busy = false;
  }
}

async function shareTicket() {
  const rows = state.ticket || planRows(state);
  try {
    const blob = await ticketImage(config, rows);
    const file = new File([blob], 'plan-ticket.png', { type: 'image/png' });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ title: config.ticket.brand, text: planText(rows), files: [file] });
      return;
    }
    await navigator.share({ title: config.ticket.brand, text: planText(rows) });
  } catch (error) {
    if (error?.name !== 'AbortError') copyPlan(rows);
  }
}

root.addEventListener('click', event => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;
  const value = target.dataset.value || '';

  if (action === 'open-letter') return revealLetter(false);
  if (action === 'skip-letter') return revealLetter(true);
  if (action === 'toggle-motion') {
    motionPaused = !motionPaused;
    render(false);
    return;
  }
  if (action === 'end') {
    ended = 'Если передумаешь или захочется обсудить все просто в переписке — я всегда на связи.';
    render();
    return;
  }
  if (action === 'restart') {
    ended = '';
    state = freshState();
    persist();
    render();
    return;
  }
  if (action === 'back') {
    let prev = state.history.pop();
    while (prev === 4 && !needsDetails() && state.history.length) prev = state.history.pop();
    state.screen = prev || 1;
    persist();
    render();
    return;
  }
  if (action === 'answer') {
    if (state.answer !== null) return;
    state.answer = Number(value);
    persist();
    render(false);
    return;
  }
  if (action === 'skip-game') {
    state.answer = null;
    go(3);
    return;
  }
  if (action === 'activity') {
    const idx = state.selected.indexOf(value);
    if (idx >= 0) state.selected.splice(idx, 1);
    else state.selected.push(value);
    persist();
    render(false);
    return;
  }
  if (action === 'detail') {
    const sep = value.indexOf('|');
    const actId = value.slice(0, sep);
    const detail = value.slice(sep + 1);
    const nextDetail = state.details[actId] === detail ? '' : detail;
    state.details[actId] = nextDetail;
    persist();
    render(false);
    if (nextDetail === 'У меня есть фильм' || nextDetail === 'У меня есть своя выставка') {
      root.querySelector(`[data-idea-for="${actId}"]`)?.focus();
    }
    return;
  }
  if (action === 'skip-details') {
    go(5);
    return;
  }
  if (action === 'date') {
    if (!allowedDate(value)) return;
    if (state.date !== value) state.time = '';
    state.date = value;
    persist();
    render(false);
    return;
  }
  if (action === 'date-flex') {
    state.date = DATE_FLEX;
    state.time = LATER;
    go(6);
    return;
  }
  if (action === 'time') {
    state.time = value;
    persist();
    render(false);
    return;
  }
  if (action === 'flower-item') {
    state.flowersChoice = '';
    const idx = state.selectedFlowers.indexOf(value);
    if (idx >= 0) state.selectedFlowers.splice(idx, 1);
    else state.selectedFlowers.push(value);
    persist();
    render(false);
    return;
  }
  if (action === 'flower-choice') {
    const next = state.flowersChoice === value ? '' : value;
    state.flowersChoice = next;
    if (next) {
      state.selectedFlowers = [];
      state.flowersText = '';
    }
    persist();
    render(false);
    return;
  }
  if (action === 'skip-flowers') {
    state.flowersChoice = '';
    state.selectedFlowers = [];
    state.flowersText = '';
    go(8);
    return;
  }
  if (action === 'edit-flowers') {
    go(7);
    return;
  }
  if (action === 'reward') {
    state.rewardChoice = value;
    persist();
    render(false);
    return;
  }
  if (action === 'next') {
    if (state.screen === 3) {
      if (!state.selected.length) return notice('Выбери хотя бы один формат вечера.', 'error');
      if (state.selected.includes('custom') && !state.custom.trim()) return notice('Напиши свой вариант или сними выделение с карточки.', 'error');
    }
    if (state.screen === 5) {
      if (!state.date || (state.date !== DATE_FLEX && !allowedDate(state.date))) {
        return notice('Выбери доступную дату в календаре.', 'error');
      }
    }
    if (state.screen === 6) {
      if (!allowedTime(state.date, state.time)) return notice('Выбери удобное время или «Договоримся позже».', 'error');
    }
    go(stepForward(state.screen));
    return;
  }
  if (action === 'submit') return submit();
  if (action === 'download') return downloadTicket();
  if (action === 'copy') return copyPlan(state.ticket || planRows(state));
  if (action === 'share') return shareTicket();
  if (action === 'edit') {
    state.ticket = null;
    state.submissionId = makeSubmissionId();
    go(3, false);
  }
});

root.addEventListener('input', event => {
  const { name, value } = event.target;
  if (!name) return;
  if (name === 'flowersText') {
    state.flowersText = value;
    if (value.trim()) state.flowersChoice = '';
  } else if (name.startsWith('idea:')) {
    const actId = name.slice(5);
    state.ideas = state.ideas || {};
    state.ideas[actId] = value;
  } else if (name in state) {
    state[name] = value;
  }
  persist();
});

render(false);
