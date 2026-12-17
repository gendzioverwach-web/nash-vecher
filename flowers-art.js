// JUL-DES-001 · Ботаническая открытка для вопроса о любимых цветах
// 6 узнаваемых цветочных иллюстраций в бумажно-гравюрной эстетике проекта + мягкий цветовой отклик при выборе.

export const FLOWER_ITEMS = [
  {
    id: 'peonies',
    label: 'Пионы',
    mood: 'нежные и пышные',
    tint: '#e9c8c7',
    svg: `
      <g class="fl-stem">
        <path d="M40 72 Q39 58 40 46" stroke="currentColor" stroke-width="1.6"/>
        <path d="M40 62 Q29 58 26 50 Q35 51 40 58" fill="#dce3d5" stroke="currentColor" stroke-width="1.25"/>
        <path d="M40 58 Q50 53 54 46 Q45 48 40 55" fill="#dce3d5" stroke="currentColor" stroke-width="1.25"/>
      </g>
      <g class="fl-bloom">
        <circle cx="40" cy="34" r="15" fill="var(--fl-tint, #f5e6df)" stroke="currentColor" stroke-width="1.4"/>
        <path d="M27 33 Q31 20 40 22 Q49 20 53 33 Q52 44 40 45 Q28 44 27 33 Z" fill="var(--fl-tint, #f5e6df)" stroke="currentColor" stroke-width="1.35"/>
        <path d="M31 32 Q36 24 42 27 Q48 25 49 34 Q46 40 39 40 Q32 40 31 32 Z" fill="#fff9ef" stroke="currentColor" stroke-width="1.25"/>
        <path d="M35 33 Q40 28 45 33 Q42 38 36 37" fill="none" stroke="currentColor" stroke-width="1.2"/>
        <circle cx="40" cy="33" r="2.2" fill="#e2bc9b" stroke="currentColor" stroke-width="1"/>
      </g>
    `,
  },
  {
    id: 'tulips',
    label: 'Тюльпаны',
    mood: 'весенние и легкие',
    tint: '#efd1be',
    svg: `
      <g class="fl-stem">
        <path d="M40 72 Q41 58 40 43" stroke="currentColor" stroke-width="1.6"/>
        <path d="M40 68 Q27 59 25 41 Q34 51 40 62" fill="#dce3d5" stroke="currentColor" stroke-width="1.3"/>
        <path d="M40 66 Q51 58 55 44 Q46 53 40 61" fill="#dce3d5" stroke="currentColor" stroke-width="1.3"/>
      </g>
      <g class="fl-bloom">
        <path d="M31 24 Q28 42 40 45 Q52 42 49 24 L44 30 L40 21 L36 30 Z" fill="var(--fl-tint, #f5e6df)" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/>
        <path d="M40 21 Q36 33 40 45 Q44 33 40 21" fill="#fff9ef" fill-opacity=".5" stroke="currentColor" stroke-width="1.15"/>
      </g>
    `,
  },
  {
    id: 'roses',
    label: 'Розы',
    mood: 'теплая классика',
    tint: '#e5bdbb',
    svg: `
      <g class="fl-stem">
        <path d="M40 72 V44" stroke="currentColor" stroke-width="1.6"/>
        <path d="M40 62 L37 59 M40 53 L43 50" stroke="currentColor" stroke-width="1.3"/>
        <path d="M40 60 Q28 57 25 49 Q34 49 40 56" fill="#dce3d5" stroke="currentColor" stroke-width="1.25"/>
        <path d="M40 55 Q52 51 54 44 Q46 45 40 52" fill="#dce3d5" stroke="currentColor" stroke-width="1.25"/>
      </g>
      <g class="fl-bloom">
        <path d="M29 31 Q29 44 40 45 Q51 44 51 31 Q50 22 40 21 Q30 22 29 31 Z" fill="var(--fl-tint, #f5e6df)" stroke="currentColor" stroke-width="1.45"/>
        <path d="M34 30 C34 25 44 24 45 30 C46 35 37 38 35 33 C34 29 41 28 41 32" fill="none" stroke="currentColor" stroke-width="1.35"/>
        <path d="M33 43 L40 47 L47 43" fill="#dce3d5" stroke="currentColor" stroke-width="1.2"/>
      </g>
    `,
  },
  {
    id: 'eustoma',
    label: 'Эустомы',
    mood: 'воздушные и тонкие',
    tint: '#e5dbe9',
    svg: `
      <g class="fl-stem">
        <path d="M40 72 Q40 57 38 43 M40 58 Q49 51 52 38" stroke="currentColor" stroke-width="1.5" fill="none"/>
        <path d="M40 64 Q30 61 28 54 Q35 55 40 60" fill="#dce3d5" stroke="currentColor" stroke-width="1.2"/>
      </g>
      <g class="fl-bloom">
        <!-- Main airy blossom -->
        <path d="M26 30 Q26 42 38 43 Q49 41 48 29 Q43 23 37 25 Q31 22 26 30 Z" fill="var(--fl-tint, #f5e6df)" stroke="currentColor" stroke-width="1.4"/>
        <path d="M32 32 Q37 27 42 32 Q39 38 34 36" fill="#fff9ef" stroke="currentColor" stroke-width="1.15"/>
        <!-- Side bud -->
        <path d="M48 31 Q49 40 54 39 Q59 38 57 30 L53 26 Z" fill="var(--fl-tint, #f5e6df)" stroke="currentColor" stroke-width="1.3"/>
      </g>
    `,
  },
  {
    id: 'chamomile',
    label: 'Ромашки',
    mood: 'искренние и светлые',
    tint: '#f3e5c3',
    svg: `
      <g class="fl-stem">
        <path d="M40 72 Q42 58 40 42" stroke="currentColor" stroke-width="1.6"/>
        <path d="M40 61 Q30 58 27 52 M40 56 Q50 53 53 47" stroke="currentColor" stroke-width="1.3" fill="none"/>
      </g>
      <g class="fl-bloom">
        <g fill="#fff9ef" stroke="currentColor" stroke-width="1.25">
          <ellipse cx="40" cy="21" rx="3.5" ry="7.5"/>
          <ellipse cx="40" cy="45" rx="3.5" ry="7.5"/>
          <ellipse cx="28" cy="33" rx="7.5" ry="3.5"/>
          <ellipse cx="52" cy="33" rx="7.5" ry="3.5"/>
          <ellipse cx="31.5" cy="24.5" rx="3.3" ry="7" transform="rotate(-45 31.5 24.5)"/>
          <ellipse cx="48.5" cy="41.5" rx="3.3" ry="7" transform="rotate(-45 48.5 41.5)"/>
          <ellipse cx="48.5" cy="24.5" rx="3.3" ry="7" transform="rotate(45 48.5 24.5)"/>
          <ellipse cx="31.5" cy="41.5" rx="3.3" ry="7" transform="rotate(45 31.5 41.5)"/>
        </g>
        <circle cx="40" cy="33" r="6" fill="var(--fl-tint, #e2bc9b)" stroke="currentColor" stroke-width="1.35"/>
        <circle cx="38.5" cy="31.5" r="1" fill="currentColor" opacity=".55"/>
        <circle cx="42" cy="34" r="1" fill="currentColor" opacity=".55"/>
      </g>
    `,
  },
  {
    id: 'hydrangea',
    label: 'Гортензии',
    mood: 'облачные и нежные',
    tint: '#d9e3eb',
    svg: `
      <g class="fl-stem">
        <path d="M40 72 V46" stroke="currentColor" stroke-width="1.7"/>
        <path d="M40 64 Q27 60 24 50 Q34 50 40 58" fill="#dce3d5" stroke="currentColor" stroke-width="1.3"/>
        <path d="M40 62 Q53 58 56 48 Q46 48 40 57" fill="#dce3d5" stroke="currentColor" stroke-width="1.3"/>
      </g>
      <g class="fl-bloom">
        <circle cx="40" cy="33" r="15.5" fill="var(--fl-tint, #f5e6df)" stroke="currentColor" stroke-width="1.35" stroke-dasharray="2.5 2"/>
        <!-- Cloud cluster of delicate 4-petal florets -->
        <g fill="#fff9ef" stroke="currentColor" stroke-width="1.15">
          <circle cx="34" cy="28" r="5"/><circle cx="46" cy="28" r="5"/>
          <circle cx="30" cy="36" r="5"/><circle cx="50" cy="36" r="5"/>
          <circle cx="40" cy="39" r="5.2"/><circle cx="40" cy="25" r="4.8"/>
          <circle cx="40" cy="32" r="5.2" fill="var(--fl-tint, #f5e6df)"/>
        </g>
        <circle cx="40" cy="32" r="1.4" fill="currentColor"/>
        <circle cx="34" cy="28" r="1" fill="currentColor" opacity=".7"/>
        <circle cx="46" cy="28" r="1" fill="currentColor" opacity=".7"/>
        <circle cx="40" cy="39" r="1" fill="currentColor" opacity=".7"/>
      </g>
    `,
  },
];

export const FLOWER_EXCLUSIVE_OPTIONS = [
  {
    id: 'any',
    label: 'На твой вкус',
    caption: 'Любой красивый букет',
    icon: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.2 5.3L20 10.5l-5.8 2.2L12 18l-2.2-5.3L4 10.5l5.8-2.2Z" fill="#e2bc9b" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'none',
    label: 'Лучше без цветов',
    caption: 'Без букета в этот раз',
    icon: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 17C6 10 11 6 19 6c0 8-4 13-11 13-1 0-2-.5-2-2Z" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><path d="M6 17l7-7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  },
];

export function renderFlowerArt(item) {
  return `<svg class="flower-svg" style="--fl-tint:${item.tint}" viewBox="0 0 80 78" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${item.svg}</svg>`;
}
