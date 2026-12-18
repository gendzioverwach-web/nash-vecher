import { invitation as defaultConfig } from './invitation.js?v=uni-02';

export function ticketCopy(config = defaultConfig) {
  return {
    brand: config.ticket?.brand || 'У меня есть план',
    edition: config.ticket?.edition || 'ЛИЧНЫЙ СУВЕНИР · ЗИМА 2026',
    title: config.ticket?.title || 'Ты & Я',
    subtitle: config.ticket?.subtitle || 'Санкт-Петербург · Наш вечер',
    quote: config.ticket?.quote || 'Будет приятно провести этот вечер вместе.',
    details: config.ticket?.details || 'Точное место и детали уточним в переписке.',
    author: config.author || 'Саша',
  };
}

export function ticketData(rows) {
  const plan = Object.fromEntries(rows);
  const blocks = rows
    .filter(([label]) => !['Получатель', 'Город', 'Дата', 'Время'].includes(label))
    .map(([label, value]) => [label === 'Активности' ? 'План вечера' : label, value]);
  return { date: plan['Дата'], time: plan['Время'], blocks };
}

function wrap(context, text, width) {
  const lines = [];
  for (const paragraph of String(text).split('\n')) {
    let current = '';
    for (const character of paragraph) {
      if (current && context.measureText(current + character).width > width) {
        const lastSpace = current.lastIndexOf(' ');
        if (lastSpace > 0) {
          lines.push(current.slice(0, lastSpace));
          current = current.slice(lastSpace + 1);
        } else {
          lines.push(current);
          current = '';
        }
      }
      current += character;
    }
    lines.push(current);
  }
  return lines;
}

function drawRoundedRect(pen, x, y, w, h, r) {
  pen.beginPath();
  pen.moveTo(x + r, y);
  pen.lineTo(x + w - r, y);
  pen.quadraticCurveTo(x + w, y, x + w, y + r);
  pen.lineTo(x + w, y + h - r);
  pen.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  pen.lineTo(x + r, y + h);
  pen.quadraticCurveTo(x, y + h, x, y + h - r);
  pen.lineTo(x, y + r);
  pen.quadraticCurveTo(x, y, x + r, y);
  pen.closePath();
}

function drawArchedWinterWindow(pen, x, y, w, h) {
  const archR = w / 2;
  const springY = y + h * 0.44;
  pen.save();
  pen.beginPath();
  pen.moveTo(x, y + h);
  pen.lineTo(x, springY);
  pen.ellipse(x + archR, springY, archR, springY - y, 0, Math.PI, 0, false);
  pen.lineTo(x + w, y + h);
  pen.closePath();
  pen.clip();

  const sky = pen.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#1e2e2c');
  sky.addColorStop(0.65, '#3f5a55');
  sky.addColorStop(1, '#e9d9c6');
  pen.fillStyle = sky;
  pen.fillRect(x, y, w, h);

  // Полумесяц и звезды
  pen.fillStyle = '#f3d299';
  pen.beginPath();
  pen.arc(x + w * 0.19, y + h * 0.30, 14, 0, 2 * Math.PI);
  pen.fill();
  pen.fillStyle = '#243634';
  pen.beginPath();
  pen.arc(x + w * 0.19 + 6, y + h * 0.30 - 4, 12, 0, 2 * Math.PI);
  pen.fill();

  pen.fillStyle = 'rgba(255, 249, 239, 0.85)';
  for (const [sx, sy, sr] of [[0.4, 0.2, 2.2], [0.69, 0.24, 2.6], [0.83, 0.34, 2]]) {
    pen.beginPath();
    pen.arc(x + w * sx, y + h * sy, sr, 0, 2 * Math.PI);
    pen.fill();
  }

  // Силуэт зимнего Петербурга
  pen.fillStyle = 'rgba(33, 50, 48, 0.88)';
  pen.beginPath();
  pen.moveTo(x, y + h);
  pen.lineTo(x, y + h * 0.73);
  pen.lineTo(x + w * 0.12, y + h * 0.59);
  pen.lineTo(x + w * 0.24, y + h * 0.73);
  pen.lineTo(x + w * 0.24, y + h * 0.64);
  pen.lineTo(x + w * 0.37, y + h * 0.56);
  pen.lineTo(x + w * 0.51, y + h * 0.66);
  pen.lineTo(x + w * 0.51, y + h * 0.58);
  pen.lineTo(x + w * 0.60, y + h * 0.44);
  pen.lineTo(x + w * 0.69, y + h * 0.58);
  pen.lineTo(x + w * 0.69, y + h * 0.68);
  pen.lineTo(x + w * 0.85, y + h * 0.58);
  pen.lineTo(x + w, y + h * 0.69);
  pen.lineTo(x + w, y + h);
  pen.closePath();
  pen.fill();

  // Теплые окна и золотой фонарь
  pen.fillStyle = 'rgba(243, 210, 153, 0.85)';
  pen.fillRect(x + w * 0.29, y + h * 0.71, 9, 14);
  pen.fillRect(x + w * 0.34, y + h * 0.71, 9, 14);
  pen.fillRect(x + w * 0.75, y + h * 0.73, 9, 14);

  const lanternGlow = pen.createRadialGradient(x + w * 0.87, y + h * 0.74, 2, x + w * 0.87, y + h * 0.74, 28);
  lanternGlow.addColorStop(0, 'rgba(255, 244, 214, 0.95)');
  lanternGlow.addColorStop(0.4, 'rgba(243, 210, 153, 0.45)');
  lanternGlow.addColorStop(1, 'rgba(243, 210, 153, 0)');
  pen.fillStyle = lanternGlow;
  pen.beginPath();
  pen.arc(x + w * 0.87, y + h * 0.74, 28, 0, 2 * Math.PI);
  pen.fill();

  // Снежный край
  pen.fillStyle = 'rgba(252, 247, 238, 0.92)';
  pen.beginPath();
  pen.moveTo(x, y + h * 0.91);
  pen.quadraticCurveTo(x + w * 0.28, y + h * 0.83, x + w * 0.53, y + h * 0.90);
  pen.quadraticCurveTo(x + w * 0.78, y + h * 0.95, x + w, y + h * 0.88);
  pen.lineTo(x + w, y + h);
  pen.lineTo(x, y + h);
  pen.closePath();
  pen.fill();
  pen.restore();

  // Контур арки
  pen.strokeStyle = '#a89c87';
  pen.lineWidth = 2;
  pen.beginPath();
  pen.moveTo(x, y + h);
  pen.lineTo(x, springY);
  pen.ellipse(x + archR, springY, archR, springY - y, 0, Math.PI, 0, false);
  pen.lineTo(x + w, y + h);
  pen.closePath();
  pen.stroke();
}

export function ticketImage(config, rows) {
  const canvas = document.createElement('canvas');
  const pen = canvas.getContext('2d');
  if (!pen) return Promise.reject(new Error('Canvas недоступен'));
  const copy = ticketCopy(config);
  const { date, time, blocks } = ticketData(rows);

  const center = 380;
  const outerLeft = 48;
  const outerRight = 712;
  const cardW = outerRight - outerLeft;
  const innerLeft = 92;
  const innerRight = 668;
  const contentWidth = innerRight - innerLeft;
  const valueStep = 36;

  pen.font = '28px Arial';
  const wrappedBlocks = blocks.map(([label, value]) => [label, wrap(pen, value, contentWidth)]);
  pen.font = '30px Georgia';
  const schedule = [wrap(pen, date, 240), wrap(pen, time, 240)];

  const archTop = 104;
  const archH = 220;
  const titleY = archTop + archH + 54;
  const scheduleTop = titleY + 64;
  const scheduleH = 56 + Math.max(...schedule.map(lines => lines.length)) * 38;
  const planTop = scheduleTop + scheduleH + 46;
  const perforation = planTop + wrappedBlocks.reduce((total, [, lines]) => total + 52 + valueStep * lines.length, 0) + 12;

  pen.font = 'italic 25px Georgia';
  const quoteLines = copy.quote ? wrap(pen, copy.quote, contentWidth - 130) : [];
  const sealBottom = perforation + 132 + quoteLines.length * 32;
  canvas.width = 760;
  canvas.height = sealBottom + 78;

  function fillText(value, x, y, font, color = '#282822', align = 'center', maxWidth = contentWidth) {
    pen.font = font;
    pen.textAlign = align;
    pen.fillStyle = color;
    pen.fillText(value, x, y, maxWidth);
  }

  // Фон и скругленная открытка Варианта 2
  pen.fillStyle = '#e9e2d6';
  pen.fillRect(0, 0, canvas.width, canvas.height);

  drawRoundedRect(pen, outerLeft, 30, cardW, canvas.height - 60, 24);
  pen.fillStyle = '#fcf7ee';
  pen.fill();
  pen.strokeStyle = '#a89c87';
  pen.lineWidth = 2.5;
  pen.stroke();

  drawRoundedRect(pen, outerLeft + 16, 46, cardW - 32, canvas.height - 92, 16);
  pen.strokeStyle = '#cfc3b1';
  pen.lineWidth = 1.5;
  pen.stroke();

  fillText(copy.edition.toLocaleUpperCase('ru-RU'), center, 84, 'bold 17px Arial', '#813d40');

  // Арочное окно с зимним Петербургом
  drawArchedWinterWindow(pen, innerLeft, archTop, contentWidth, archH);

  fillText(copy.title, center, titleY, '56px Georgia', '#282822');
  fillText(copy.subtitle, center, titleY + 34, 'italic 23px Georgia', '#655c4e');

  // Плашка расписания
  drawRoundedRect(pen, innerLeft, scheduleTop, contentWidth, scheduleH, 14);
  pen.fillStyle = '#f4ece0';
  pen.fill();
  pen.strokeStyle = '#cfc3b1';
  pen.lineWidth = 1.5;
  pen.stroke();

  pen.beginPath();
  pen.moveTo(center, scheduleTop + 16);
  pen.lineTo(center, scheduleTop + scheduleH - 16);
  pen.stroke();

  schedule.forEach((lines, index) => {
    const x = index === 0 ? innerLeft + contentWidth * 0.25 : innerLeft + contentWidth * 0.75;
    fillText(index === 0 ? 'КОГДА' : 'ВО СКОЛЬКО', x, scheduleTop + 34, 'bold 16px Arial', '#655c4e');
    lines.forEach((value, row) => fillText(value, x, scheduleTop + 72 + row * 38, 'bold 28px Georgia', '#282822', 'center', 240));
  });

  // Блоки плана (без цветов!)
  let y = planTop;
  for (const [label, lines] of wrappedBlocks) {
    fillText(label.toLocaleUpperCase('ru-RU'), innerLeft, y, 'bold 17px Arial', '#655c4e', 'left');
    y += 38;
    for (const value of lines) {
      fillText(value, innerLeft, y, '27px Arial', '#282822', 'left');
      y += valueStep;
    }
    y += 14;
  }

  // Почтовая перфорация «марка»
  pen.strokeStyle = 'rgba(129, 61, 64, 0.45)';
  pen.lineWidth = 2.5;
  pen.setLineDash([3, 10]);
  pen.lineCap = 'round';
  pen.beginPath();
  pen.moveTo(outerLeft + 28, perforation);
  pen.lineTo(outerRight - 28, perforation);
  pen.stroke();
  pen.setLineDash([]);
  pen.lineCap = 'butt';

  // Печать & и цитата
  const sealX = innerLeft + 48;
  const sealY = perforation + 68;
  const sealGrad = pen.createLinearGradient(sealX - 36, sealY - 36, sealX + 36, sealY + 36);
  sealGrad.addColorStop(0, '#fff8ee');
  sealGrad.addColorStop(1, '#ebd5be');
  pen.fillStyle = sealGrad;
  pen.beginPath();
  pen.arc(sealX, sealY, 38, 0, 2 * Math.PI);
  pen.fill();
  pen.strokeStyle = '#813d40';
  pen.lineWidth = 2.2;
  pen.stroke();
  pen.strokeStyle = '#c9a176';
  pen.lineWidth = 1.4;
  pen.beginPath();
  pen.arc(sealX, sealY, 31, 0, 2 * Math.PI);
  pen.stroke();
  fillText('&', sealX, sealY + 12, 'italic 36px Georgia', '#813d40');

  quoteLines.forEach((value, row) => {
    fillText(value, innerLeft + 106, perforation + 56 + row * 32, 'italic 24px Georgia', '#813d40', 'left', contentWidth - 110);
  });
  fillText(copy.author, innerRight, perforation + 114 + quoteLines.length * 20, 'italic 27px Georgia', '#282822', 'right');
  fillText(copy.details, center, canvas.height - 46, '19px Arial', '#655c4e');

  return new Promise((resolve, reject) => canvas.toBlob(
    blob => blob ? resolve(blob) : reject(new Error('Не удалось сформировать PNG')), 'image/png',
  ));
}
