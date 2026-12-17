// Финальные анимированные сцены Направления B («Петербургская открытка»)
// Объединяет анимационные классы JUL-DES-001 и бесшовные градиентные фоны из polish/*-scene-b-fixed.svg.

const pineSvgB = `
  <path d="M0-13 L-5.5-5 H-2.5 L-7 2 H-3.5 L-8 9 H8 L3.5 2 H7 L2.5-5 H5.5 Z" fill="#e8d8c8" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
  <path d="M-3.5-5.5 Q0-3.5 3.5-5.5 M-5 1.5 Q0 3.5 5 1.5" stroke="#fff9ef" stroke-width="1.15" opacity="0.9"/>
  <path d="M0 9 V13.5" stroke="currentColor" stroke-width="1.5"/>
`;

const SCENES_B = {
  restaurant: `
    <defs>
      <radialGradient id="rest-candle-glow" cx="26%" cy="34%" r="54%">
        <stop offset="0%" stop-color="#f7dba7" stop-opacity="0.72"/>
        <stop offset="42%" stop-color="#e2bc9b" stop-opacity="0.3"/>
        <stop offset="100%" stop-color="#faf5ec" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="rest-plate-wash" cx="50%" cy="62%" r="48%">
        <stop offset="0%" stop-color="#efe3d4" stop-opacity="0.55"/>
        <stop offset="70%" stop-color="#f6ede0" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#faf5ec" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g class="scene-layer scene-b">
      <ellipse cx="70" cy="48" rx="64" ry="38" fill="url(#rest-plate-wash)"/>
      <circle class="b-candle-halo" cx="34" cy="34" r="36" fill="url(#rest-candle-glow)"/>
      <path d="M14 68 H126" stroke="currentColor" stroke-width="0.9" opacity="0.22"/>
      <g opacity="0.82">
        <path d="M111 22 H123 L121 34 Q117 39 113 34 Z" fill="#fff9ef" stroke="currentColor" stroke-width="1.25"/>
        <path d="M113 30 Q117 33.5 121 30" stroke="currentColor" stroke-width="1.4" opacity="0.65"/>
        <path d="M117 37 V51 M112 51 H122" stroke="currentColor" stroke-width="1.25"/>
      </g>
      <g class="b-candle">
        <path d="M18 53 H28 M20 55 H26" stroke="currentColor" stroke-width="1.2"/>
        <rect x="20" y="34" width="6" height="19" rx="1.5" fill="#fff9ef" stroke="currentColor" stroke-width="1.2"/>
        <path class="b-flame" d="M23 22 Q26.5 27.5 23 32 Q19.5 27.5 23 22 Z" fill="#f7dba7" stroke="currentColor" stroke-width="1"/>
      </g>
      <ellipse cx="70" cy="60" rx="38" ry="20" fill="#fff9ef" stroke="currentColor" stroke-width="1.65"/>
      <ellipse cx="70" cy="60" rx="27" ry="13.5" fill="#f6eadc" stroke="currentColor" stroke-width="1.1" opacity="0.55"/>
      <path d="M55 59 Q61 50 72 51 Q83 52 84 61 Q78 68 65 67 Q56 66 55 59 Z" fill="#e7ccb8" stroke="currentColor" stroke-width="1.45"/>
      <path d="M63 57 Q70 53 76 58 M65 62 Q71 60 76 62" stroke="currentColor" stroke-width="1.1" opacity="0.6"/>
      <g class="steam-group" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round">
        <path class="steam-wisp s1" d="M62 45 Q59 38 63 32 Q66 26 63 21"/>
        <path class="steam-wisp s2" d="M71 43 Q74 36 70 29 Q67 23 71 17"/>
        <path class="steam-wisp s3" d="M79 46 Q76 40 80 34 Q82 29 80 24"/>
      </g>
      <g class="m-fork">
        <path d="M56 57 L34 29" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path d="M48 47 L58 54 M50 45 L60 51 M46 49 L55 57" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M34 29 L29 23" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      </g>
      <g class="m-knife">
        <path d="M95 37 L77 58 Q84 60 90 51 L99 41 Z" fill="#fff9ef" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/>
        <path d="M95 37 L106 24 A3 3 0 0 1 111 28 L99 41 Z" fill="currentColor" stroke="currentColor" stroke-width="1.15"/>
      </g>
    </g>
  `,

  cinema: `
    <defs>
      <radialGradient id="cin-twilight-halo" cx="50%" cy="50%" r="54%">
        <stop offset="0%" stop-color="#253230" stop-opacity="0.12"/>
        <stop offset="60%" stop-color="#3f5a55" stop-opacity="0.05"/>
        <stop offset="100%" stop-color="#faf5ec" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="cin-proj-cone" x1="12" y1="26" x2="128" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f7dba7" stop-opacity="0.62"/>
        <stop offset="55%" stop-color="#e2bc9b" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#faf5ec" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <g class="scene-layer scene-b">
      <ellipse cx="70" cy="48" rx="64" ry="38" fill="url(#cin-twilight-halo)"/>
      <polygon class="b-proj-beam" points="10,18 132,32 132,84 10,54" fill="url(#cin-proj-cone)"/>
      <circle class="b-dust d1" cx="30" cy="30" r="1.4" fill="#813d40" opacity="0.48"/>
      <circle class="b-dust d2" cx="114" cy="45" r="1.5" fill="#813d40" opacity="0.42"/>
      <circle class="b-dust d3" cx="27" cy="52" r="1.1" fill="#813d40" opacity="0.38"/>
      <g fill="currentColor" opacity="0.22">
        <rect x="18" y="24" width="3.5" height="5" rx="1"/>
        <rect x="18" y="37" width="3.5" height="5" rx="1"/>
        <rect x="18" y="50" width="3.5" height="5" rx="1"/>
        <rect x="119" y="28" width="3.5" height="5" rx="1"/>
        <rect x="119" y="41" width="3.5" height="5" rx="1"/>
        <rect x="119" y="54" width="3.5" height="5" rx="1"/>
      </g>
      <rect x="38" y="39" width="64" height="37" rx="4" fill="#fff9ef" stroke="currentColor" stroke-width="1.7"/>
      <path d="M38 49 H102" stroke="currentColor" stroke-width="1.35"/>
      <path d="M46 57 H67 M46 65 H60 M75 57 H94 M75 65 H89" stroke="currentColor" stroke-width="1.35" opacity="0.75"/>
      <path d="M70 49 V76" stroke="currentColor" stroke-width="1" opacity="0.32"/>
      <path class="b-clap-spark" d="M107 24 L109 18 L111 24 L117 26 L111 28 L109 34 L107 28 L101 26 Z" fill="#f7dba7" stroke="currentColor" stroke-width="0.9"/>
      <g class="m-clapper">
        <rect x="38" y="28" width="64" height="11" rx="2" fill="#e7ccb8" stroke="currentColor" stroke-width="1.6"/>
        <path d="M50 28 L44 39 M64 28 L58 39 M78 28 L72 39 M92 28 L86 39" stroke="currentColor" stroke-width="2.1"/>
      </g>
      <circle cx="40" cy="39" r="3" fill="currentColor"/>
      <circle cx="40" cy="39" r="1.1" fill="#fff9ef"/>
    </g>
  `,

  walk: `
    <defs>
      <radialGradient id="walk-twilight-glow" cx="50%" cy="22%" r="58%" fx="50%" fy="18%">
        <stop offset="0%" stop-color="#253230" stop-opacity="0.14"/>
        <stop offset="55%" stop-color="#4e5d59" stop-opacity="0.06"/>
        <stop offset="100%" stop-color="#faf5ec" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="lantern-ambient" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#f7dba7" stop-opacity="0.72"/>
        <stop offset="50%" stop-color="#e2bc9b" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#e2bc9b" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="snow-ground" x1="0" y1="36" x2="0" y2="92" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f6ede0" stop-opacity="0"/>
        <stop offset="40%" stop-color="#efe3d4" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#faf5ec" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <g class="scene-layer scene-b">
      <ellipse cx="70" cy="24" rx="64" ry="26" fill="url(#walk-twilight-glow)"/>
      <path d="M8 42 Q38 34 68 39 T132 37 L132 90 L8 90 Z" fill="url(#snow-ground)"/>
      <path d="M14 41 Q44 35 72 39 T126 38" stroke="currentColor" stroke-width="0.9" opacity="0.22"/>
      <path d="M31 20 A6 6 0 1 0 38 27 A4.8 4.8 0 1 1 31 20 Z" fill="#e2bc9b" stroke="currentColor" stroke-width="1" opacity="0.88"/>
      <ellipse class="b-lantern-pool" cx="101" cy="70" rx="24" ry="10" fill="url(#lantern-ambient)"/>
      <g class="b-lantern">
        <path d="M106 72 V31 Q106 25 100 25 H96" stroke="currentColor" stroke-width="1.45" fill="none" stroke-linecap="round"/>
        <circle class="b-lantern-halo" cx="96" cy="33" r="14" fill="url(#lantern-ambient)"/>
        <path d="M93 29 H99 L98 37 H94 Z" fill="#f7dba7" stroke="currentColor" stroke-width="1.2"/>
      </g>
      <path d="M64 38 C73 45 50 54 55 64 C58 72 46 79 37 85" stroke="currentColor" stroke-width="1.55" fill="none"/>
      <path d="M70 38 C81 45 61 54 69 64 C75 72 88 79 97 85" stroke="currentColor" stroke-width="1.55" fill="none"/>
      <g class="still-trees">
        <g transform="translate(50 40) scale(0.52)">${pineSvgB}</g>
        <g transform="translate(83 40) scale(0.52)">${pineSvgB}</g>
        <g transform="translate(33 61) scale(0.98)">${pineSvgB}</g>
        <g transform="translate(115 62) scale(0.86)">${pineSvgB}</g>
      </g>
      <g class="moving-trees">
        <g transform="translate(57 36)"><g class="m-walk-tree m-walk-left" style="--wd:0s">${pineSvgB}</g></g>
        <g transform="translate(76 36)"><g class="m-walk-tree m-walk-right" style="--wd:-0.72s">${pineSvgB}</g></g>
        <g transform="translate(57 36)"><g class="m-walk-tree m-walk-left" style="--wd:-1.6s">${pineSvgB}</g></g>
        <g transform="translate(76 36)"><g class="m-walk-tree m-walk-right" style="--wd:-2.32s">${pineSvgB}</g></g>
        <g transform="translate(57 36)"><g class="m-walk-tree m-walk-left" style="--wd:-3.2s">${pineSvgB}</g></g>
        <g transform="translate(76 36)"><g class="m-walk-tree m-walk-right" style="--wd:-3.92s">${pineSvgB}</g></g>
      </g>
      <g class="b-snow" fill="#fff9ef" stroke="currentColor" stroke-width="0.55">
        <circle class="sf1" cx="24" cy="25" r="1.5"/>
        <circle class="sf2" cx="54" cy="18" r="1.3"/>
        <circle class="sf3" cx="80" cy="22" r="1.6"/>
        <circle class="sf4" cx="116" cy="26" r="1.4"/>
        <circle class="sf5" cx="44" cy="48" r="1.2"/>
      </g>
    </g>
  `,

  museum: `
    <defs>
      <linearGradient id="mus-alcove-fade" x1="0" y1="12" x2="0" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#e8d8c8" stop-opacity="0.7"/>
        <stop offset="75%" stop-color="#efe4d6" stop-opacity="0.38"/>
        <stop offset="100%" stop-color="#faf5ec" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="mus-spot-beam" x1="70" y1="12" x2="70" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f7dba7" stop-opacity="0.62"/>
        <stop offset="65%" stop-color="#e2bc9b" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#faf5ec" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <g class="scene-layer scene-b">
      <path d="M28 79 V44 A42 32 0 0 1 112 44 V79 Z" fill="url(#mus-alcove-fade)" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.45"/>
      <path d="M35 79 V46 A35 26 0 0 1 105 46 V79" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.28"/>
      <g class="b-spot-sweep">
        <polygon points="62,12 78,12 104,79 36,79" fill="url(#mus-spot-beam)"/>
      </g>
      <path d="M61 12 H79 L76 16 H64 Z" fill="currentColor"/>
      <path d="M22 79 H118 M34 84 H106" stroke="currentColor" stroke-width="1.3" opacity="0.48"/>
      <g class="m-exhibit m-ex-1">
        <rect x="44" y="24" width="52" height="44" rx="2.5" fill="#e7ccb8" stroke="currentColor" stroke-width="1.65"/>
        <rect x="50" y="30" width="40" height="32" fill="#fff9ef" stroke="currentColor" stroke-width="1.15"/>
        <path d="M51 56 Q62 47 71 53 T89 55" stroke="currentColor" stroke-width="1.3" fill="none"/>
        <path d="M56 53 L64 41 L71 49 L79 43 L87 53" stroke="currentColor" stroke-width="1.25" fill="none"/>
        <circle cx="77" cy="37" r="3" fill="#f7dba7" stroke="currentColor" stroke-width="1.1"/>
      </g>
      <g class="m-exhibit m-ex-2">
        <rect x="52" y="67" width="36" height="11" rx="1.5" fill="#e7ccb8" stroke="currentColor" stroke-width="1.5"/>
        <path d="M56 67 V58 Q56 51 66 49 V44 M84 67 V58 Q84 51 74 49 V44" fill="#fff9ef" stroke="currentColor" stroke-width="1.5"/>
        <path d="M62 35 Q62 23 70 23 Q78 23 78 35 L76 42 Q70 48 64 42 Z" fill="#fff9ef" stroke="currentColor" stroke-width="1.55"/>
        <path d="M66 29 Q70 27 74 29" stroke="currentColor" stroke-width="1.1" opacity="0.6" fill="none"/>
      </g>
      <g class="m-exhibit m-ex-3">
        <path d="M63 25 H77 L75 36 Q90 44 85 60 Q82 74 70 74 Q58 74 55 60 Q50 44 65 36 Z" fill="#e7ccb8" stroke="currentColor" stroke-width="1.6"/>
        <path d="M61 25 H79 M57 51 Q70 57 83 51 M58 62 Q70 58 82 62" stroke="currentColor" stroke-width="1.25" fill="none"/>
        <path d="M63 34 Q53 35 55 45 M77 34 Q87 35 85 45" stroke="currentColor" stroke-width="1.35" fill="none"/>
      </g>
      <circle class="b-dust d1" cx="46" cy="36" r="1.2" fill="#813d40" opacity="0.42"/>
      <circle class="b-dust d2" cx="95" cy="44" r="1.4" fill="#813d40" opacity="0.38"/>
    </g>
  `,

  skating: `
    <defs>
      <radialGradient id="ice-rink-wash" cx="50%" cy="55%" r="52%">
        <stop offset="0%" stop-color="#cfe0dc" stop-opacity="0.72"/>
        <stop offset="68%" stop-color="#dce7e4" stop-opacity="0.38"/>
        <stop offset="100%" stop-color="#faf5ec" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="garland-bulb-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#f7dba7" stop-opacity="0.75"/>
        <stop offset="55%" stop-color="#e2bc9b" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#e2bc9b" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g class="scene-layer scene-b">
      <ellipse cx="70" cy="72" rx="60" ry="18" fill="url(#ice-rink-wash)"/>
      <ellipse cx="70" cy="73" rx="52" ry="12" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.24"/>
      <path d="M12 16 Q70 30 128 16" stroke="currentColor" stroke-width="1.15" opacity="0.55" fill="none"/>
      <g class="b-garland">
        <circle cx="28" cy="20" r="7" fill="url(#garland-bulb-halo)"/>
        <circle cx="49" cy="23" r="7" fill="url(#garland-bulb-halo)"/>
        <circle cx="70" cy="24" r="8" fill="url(#garland-bulb-halo)"/>
        <circle cx="91" cy="23" r="7" fill="url(#garland-bulb-halo)"/>
        <circle cx="112" cy="20" r="7" fill="url(#garland-bulb-halo)"/>
        <circle class="b-bulb bb1" cx="28" cy="20" r="2.7" fill="#f7dba7" stroke="currentColor" stroke-width="0.9"/>
        <circle class="b-bulb bb2" cx="49" cy="23" r="2.7" fill="#f7dba7" stroke="currentColor" stroke-width="0.9"/>
        <circle class="b-bulb bb3" cx="70" cy="24" r="2.9" fill="#f7dba7" stroke="currentColor" stroke-width="0.9"/>
        <circle class="b-bulb bb4" cx="91" cy="23" r="2.7" fill="#f7dba7" stroke="currentColor" stroke-width="0.9"/>
        <circle class="b-bulb bb5" cx="112" cy="20" r="2.7" fill="#f7dba7" stroke="currentColor" stroke-width="0.9"/>
      </g>
      <path class="m-skate-trace" d="M24 72 C44 80 64 65 82 72 C96 77 109 72 117 68" pathLength="1" stroke="currentColor" stroke-width="1.75" opacity="0.72" fill="none"/>
      <g class="m-skate-body">
        <path d="M52 29 H68 V45 L76 52 L90 56 V63 H50 L52 29 Z" fill="#fff9ef" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>
        <path d="M55 36 H65 M55 42 H66 M54 48 H69" stroke="currentColor" stroke-width="1.4"/>
        <path d="M55 63 V69 M83 63 V69 M44 69 H91 Q97 69 99 64" stroke="currentColor" stroke-width="1.95" stroke-linecap="round"/>
        <path class="m-ice-spark sp1" d="M42 66 L44 62 L46 66 L44 70 Z" fill="#f7dba7" stroke="currentColor" stroke-width="0.75"/>
        <circle class="m-ice-spark sp2" cx="36" cy="62" r="1.4" fill="currentColor"/>
      </g>
    </g>
  `,

  custom: `
    <defs>
      <radialGradient id="cust-spark-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#f7dba7" stop-opacity="0.75"/>
        <stop offset="55%" stop-color="#e2bc9b" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#faf5ec" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="cust-paper-wash" cx="50%" cy="52%" r="55%">
        <stop offset="0%" stop-color="#efe3d4" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#faf5ec" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g class="scene-layer scene-b">
      <ellipse cx="70" cy="48" rx="64" ry="38" fill="url(#cust-paper-wash)"/>
      <rect x="22" y="18" width="96" height="60" rx="5" fill="#fff9ef" stroke="currentColor" stroke-width="1.5"/>
      <rect x="27" y="23" width="86" height="50" rx="2.5" fill="none" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.38"/>
      <circle cx="99" cy="40" r="14" fill="url(#cust-spark-glow)"/>
      <path class="m-ink-stroke" d="M35 58 C44 41 55 65 66 51 C76 38 82 62 94 47" pathLength="1" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"/>
      <path class="b-pen-spark" d="M97 38 L99 32 L101 38 L107 40 L101 42 L99 48 L97 42 L91 40 Z" fill="#f7dba7" stroke="currentColor" stroke-width="0.95"/>
      <g class="m-pen">
        <path d="M92 48 L99 35 L114 21 L120 27 L105 41 Z" fill="#e7ccb8" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M106 29 L112 35" stroke="currentColor" stroke-width="1.4"/>
        <path d="M92 48 L98 42" stroke="currentColor" stroke-width="1.3"/>
      </g>
    </g>
  `,
};

export const reducedMotion = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

export function activityArt(id) {
  const content = SCENES_B[id] || SCENES_B.custom;
  return `<svg class="activity-scene dir-b scene-${id}" viewBox="0 0 140 94" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${content}</svg>`;
}

export function watchActivities(grid, isPaused = () => false) {
  if (!grid) return () => {};
  const cards = [...grid.querySelectorAll('[data-animated-card]')];
  const observer = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.dataset.inView = String(entry.isIntersecting);
      }
    }, { threshold: 0.12 })
    : null;
  cards.forEach((card) => observer?.observe(card));
  const handleVisibility = () => {
    grid.dataset.play = String(!document.hidden && !isPaused() && !reducedMotion());
  };
  document.addEventListener('visibilitychange', handleVisibility);
  return () => {
    observer?.disconnect();
    document.removeEventListener('visibilitychange', handleVisibility);
  };
}
