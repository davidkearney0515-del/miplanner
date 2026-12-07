// ---- Ops theme (PointsBet broadcast operations) ----
// The planner was written with tailwind colours. This layer rewrites them at render time into a flat, dense
// operations look: white canvas, black text (hierarchy from size and weight, never grey copy), PointsBet red for
// primary actions, warm grey only for borders and section backgrounds, 2-4px corners, no card shadows, Calibri.
// Colours are swapped per property (text, background, border) from explicit lists, so data colours that are not
// listed (sport and tier colours, creative tints) pass through untouched.
(function () {
  var FONT = "Calibri, Carlito, 'Segoe UI', Arial, sans-serif";
  var INK = '#111111', CANVAS = '#FFFFFF', SECTION = '#F7F5F2', LINE = '#D8D4CE', RED = '#ED1B42';
  var OK = '#087A43', WARN = '#A85B00', ERR = '#C5192D';
  var SELECT = '#EFEAE4', MID = '#EDE9E4', FAINT = '#A39E97';
  var OK_BG = '#E5F1EA', WARN_BG = '#FBF1E4', ERR_BG = '#FBE8EA', OK_LINE = '#B5D8C4', WARN_LINE = '#E8CFAE', ERR_LINE = '#EBB4BC';
  function set(list, to, into) { list.split(' ').forEach(function (h) { into[h] = to; }); return into; }

  var NEUTRAL = '#111827 #1f2937 #111 #374151 #0a0a0a #323338 #4b5563 #6b7280 #9ca3af #676879 #475569 #64748b #333 #222 #1e293b #0f172a';
  var LIGHTGREY = '#d1d5db #e5e7eb #cbd5e1 #c3c6d4 #d0d4e4 #e6e9ef #e2e8f0 #dcdfec #f1f5f9 #f0f1f5 #f4f5f7 #f3f4f6 #e5e5e5';
  var BLUE = '#1d4ed8 #2563eb #0073ea #0369a1 #1e40af #0060b9 #1e3a8a #1e3a5f #3b82f6 #155e75 #0891b2 #0086c0';
  var LIGHTBLUE = '#f0f9ff #eff6ff #e0f2fe #dbeafe #bfdbfe #cce5ff #e6f2ff #bae6fd #e6f7ff #cffafe #93c5fd #a9cdf7 #9fc2f2 #b9c6da #e6f1fd';
  var AMBER = '#92400e #b45309 #78350f #9d5d00 #854d0e #7c2d12 #d97706 #f59e0b #fbbf24 #c98a1b #b58a00';
  var LIGHTAMBER = '#fffbeb #fef3c7 #fef9c3 #fff6e6 #fff1d6 #fff7ed #ffedd5';
  var AMBERLINE = '#fde68a #ffd59a #fcd34d #ffe3b3 #efe1b3';
  var RED_ = '#b91c1c #ef4444 #dc2626 #d83a52 #e2445c #991b1b #c00000 #9f1239 #9d174d';
  var BRAND = '#ee1a42 #ed1b42 #c8123a';
  var LIGHTRED = '#fee2e2 #fff5f5 #fff1f3 #fde2e7 #fde8eb #fce7f3 #fef2f2';
  var REDLINE = '#fca5a5 #f5b6c0 #fecaca #f4c7ce';
  var GREEN = '#16a34a #059669 #037f4c #00854d #065f46 #166534 #0f5132 #1d6f42 #0c7c59';
  var LIGHTGREEN = '#dcfce7 #d1fae5 #f0fdf4 #dff6ea #eefbf4 #ecfdf5';
  var GREENLINE = '#86efac #bfe3d5 #9ce0be #c7ecd8';
  var PURPLE = '#7c3aed #5b21b6 #4a1a6e #7e3b8a #a25ddc';
  var LIGHTPURPLE = '#ede9fe #efe5fa';
  var PAGE = '#f9fafb #f8fafc #fafafa #f4f4f5 #eef0f6 #f6f7fb #f5f6f8';

  var TEXT = {};
  set(NEUTRAL, INK, TEXT); set(LIGHTGREY, FAINT, TEXT); set(BLUE, INK, TEXT); set(PURPLE, INK, TEXT);
  set(AMBER, WARN, TEXT); set(RED_, ERR, TEXT); set(BRAND, RED, TEXT); set(GREEN, OK, TEXT);

  var BG = {};
  set(PAGE + ' #f1f5f9 #f3f4f6 #f4f5f7 #f0f1f5', SECTION, BG); set('#e5e7eb #e6e9ef #e2e8f0 #dcdfec #d1d5db', MID, BG);
  set(LIGHTBLUE + ' ' + LIGHTPURPLE, SELECT, BG); set('#111827 #1f2937 #374151 #4b5563 #323338', INK, BG);
  set(LIGHTGREEN, OK_BG, BG); set(LIGHTAMBER, WARN_BG, BG); set('#f59e0b #fbbf24 #d97706', WARN, BG);
  set(LIGHTRED, ERR_BG, BG); set(BRAND + ' #dc2626 #ef4444 #e2445c', RED, BG); set('#b91c1c #d83a52 #991b1b', ERR, BG);
  // Strong blues, greens and purples were the old action colours: on a button they become the primary red.
  var ACTION = {}; set(BLUE + ' ' + GREEN + ' ' + PURPLE, 1, ACTION);
  var ACTION_ELSE = {}; set(BLUE + ' ' + PURPLE, INK, ACTION_ELSE); set(GREEN, OK, ACTION_ELSE);

  var LINE_MAP = {};
  set(LIGHTGREY + ' #9ca3af', LINE, LINE_MAP); set('#374151 #111827 #323338 #6b7280 #4b5563 #676879', INK, LINE_MAP);
  set(BLUE + ' ' + PURPLE, INK, LINE_MAP); set(LIGHTBLUE, LINE, LINE_MAP); set(AMBERLINE, WARN_LINE, LINE_MAP);
  set('#f59e0b #d97706 #fbbf24', WARN, LINE_MAP); set(REDLINE, ERR_LINE, LINE_MAP); set(RED_, ERR, LINE_MAP);
  set(BRAND, RED, LINE_MAP); set(GREENLINE, OK_LINE, LINE_MAP); set(GREEN, OK, LINE_MAP);

  var HEX = /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g;
  function via(map) { return function (s) { return String(s).replace(HEX, function (m) { return map[m.toLowerCase()] || m; }); }; }
  var text = via(TEXT), line = via(LINE_MAP);
  function bg(v, isButton) {
    var s = String(v);
    if (/gradient\(/.test(s)) { var f = s.match(HEX); s = f ? f[0] : s; }
    return s.replace(HEX, function (m) {
      var k = m.toLowerCase();
      if (ACTION[k]) return isButton ? RED : ACTION_ELSE[k];
      return BG[k] || m;
    });
  }
  function px(v) { return typeof v === 'number' ? v : (typeof v === 'string' && /^[\d.]+px$/.test(v) ? parseFloat(v) : null); }
  function size(n) { return n <= 12 ? 13 : n === 13 ? 14 : n; }
  var BORDER_KEYS = ['border', 'borderTop', 'borderBottom', 'borderLeft', 'borderRight', 'borderColor', 'borderTopColor',
    'borderBottomColor', 'borderLeftColor', 'borderRightColor'];
  var memo = typeof WeakMap === 'function' ? new WeakMap() : null;

  function themeStyle(type, st) {
    var o = {}, k, isButton = type === 'button' || (type === 'label' && st.cursor === 'pointer');
    for (k in st) o[k] = st[k];
    if ('fontFamily' in o && !/mono/i.test(String(o.fontFamily))) o.fontFamily = FONT;
    var fs = px(o.fontSize); if (fs != null) o.fontSize = size(fs);
    if (o.fontWeight >= 600 || o.fontWeight === 'bold') o.fontWeight = 700;
    // Square-ish corners. Small dots and true circles keep theirs.
    var br = px(o.borderRadius), w = px(o.width), hgt = px(o.height);
    if (br != null && br > 4 && !(w != null && w === hgt && w <= 24)) o.borderRadius = isButton || type === 'input' || type === 'select' ? 3 : 4;
    if (typeof o.color === 'string') o.color = text(o.color);
    if (typeof o.fill === 'string') o.fill = text(o.fill);
    if (typeof o.stroke === 'string') o.stroke = text(o.stroke);
    var hadBg = false;
    ['background', 'backgroundColor'].forEach(function (key) {
      if (typeof o[key] === 'string' && (/#/.test(o[key]) || /gradient\(/.test(o[key]))) { o[key] = bg(o[key], isButton); hadBg = true; }
    });
    BORDER_KEYS.forEach(function (key) { if (typeof o[key] === 'string' && /#/.test(o[key])) o[key] = line(o[key]); });
    if (typeof o.outline === 'string' && /#/.test(o.outline)) o.outline = o.outline.replace(HEX, function (m) { return BLUE.indexOf(m.toLowerCase()) >= 0 ? RED : (LINE_MAP[m.toLowerCase()] || m); });
    // Cards lose their shadow and become bordered sections. Rings and inset bars stay (they mark selection).
    if (typeof o.boxShadow === 'string' && o.boxShadow !== 'none') {
      if (/inset|^0 0 0 /.test(o.boxShadow)) o.boxShadow = o.boxShadow.replace(HEX, function (m) { var x = m.toLowerCase(); return BLUE.indexOf(x) >= 0 ? RED : (LINE_MAP[x] || m); });
      else {
        o.boxShadow = 'none';
        var white = !hadBg || /^(#fff|#ffffff|white)$/i.test(String(o.background || o.backgroundColor || ''));
        if (white && !o.border && !o.borderTop && !o.borderBottom) o.border = '1px solid ' + LINE;
      }
    }
    // Text-only buttons that used blue are now black links.
    if ((isButton || type === 'a') && typeof st.color === 'string' && BLUE.indexOf(st.color.toLowerCase()) >= 0 &&
        (!st.background || /^(none|transparent)$/.test(st.background)) && (!st.border || /^(none|0)$/.test(String(st.border)))) {
      o.textDecoration = 'underline'; o.textUnderlineOffset = 2;
    }
    return o;
  }

  var EMOJI = /[\u{1F300}-\u{1FAFF}\u{1F000}-\u{1F2FF}️‍]\s?/gu;
  // One line-icon set (24px grid, 2px stroke) replaces the arrow and tick characters in button labels.
  var GLYPH = /^\s*([↓⬇↑⬆↻↺⟲⟳→✓✔⚠])️?\s*/;
  var ICON_OF = { '↓': 'down', '⬇': 'down', '↑': 'up', '⬆': 'up', '↻': 'redo', '↺': 'redo', '⟲': 'redo', '⟳': 'redo',
    '→': 'right', '✓': 'check', '✔': 'check', '⚠': 'alert' };
  var PATHS = {
    down: ['M12 3v12', 'M7 10l5 5 5-5', 'M5 21h14'], up: ['M12 21V9', 'M7 14l5-5 5 5', 'M5 3h14'],
    redo: ['M3 12a9 9 0 0 1 15.4-6.4L21 8', 'M21 3v5h-5', 'M21 12a9 9 0 0 1-15.4 6.4L3 16', 'M3 21v-5h5'],
    fill: ['M12 5v14', 'M6 13l6 6 6-6'], right: ['M5 12h14', 'M13 6l6 6-6 6'], check: ['M20 6L9 17l-5-5'], alert: ['M12 9v4', 'M12 17h.01', 'M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z']
  };
  // Helper paragraphs the interface now explains by itself (column titles, tooltips, the controls).
  var HIDE = ['ESPN · per day, per sports code', 'Import a QMS client schedule or the production specs export',
    'Drag a creative from Creatives, or type it.', 'Drag a creative onto All markets, or onto a state that runs something different.',
    'Drag a creative onto a week, a state, or a column heading', "Upload Fox's clear .xlsx", 'Drag a creative onto a panel’s week'];
  function hidden(args) {
    if (args.length !== 3 || typeof args[2] !== 'string') return false;
    for (var i = 0; i < HIDE.length; i++) if (args[2].indexOf(HIDE[i]) === 0) return true;
    return false;
  }
  function noEmoji(v) {
    if (typeof v === 'string') return v.replace(EMOJI, '');
    if (Array.isArray(v)) { var ch = false, r = v.map(function (x) { var y = typeof x === 'string' ? noEmoji(x) : x; if (y !== x) ch = true; return y; }); return ch ? r : v; }
    return v;
  }
  var orig = React.createElement;
  function icon(name) {
    return orig('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
      style: { display: 'inline-block', verticalAlign: '-2px', marginRight: 6, flex: 'none' } },
      PATHS[name].map(function (d, i) { return orig('path', { key: i, d: d }); }));
  }
  function filled(st) {
    var b = st && (st.background || st.backgroundColor);
    return typeof b === 'string' && !/^(#fff|#ffffff|white|none|transparent)$/i.test(b.trim());
  }
  React.createElement = function (type, props) {
    if (typeof type === 'string' && arguments.length > 2) {
      if ((type === 'div' || type === 'span' || type === 'p') && hidden(arguments)) return null;
      var a2 = Array.prototype.slice.call(arguments), ch2 = false;
      var asButton = type === 'button' || (type === 'label' && props && props.style && props.style.cursor === 'pointer');
      for (var i = 2; i < a2.length; i++) {
        var v = a2[i];
        if (asButton && typeof v === 'string' && GLYPH.test(v)) {
          var g = ICON_OF[v.match(GLYPH)[1]], rest = v.replace(GLYPH, '').replace(EMOJI, '');
          if (g === 'down' && /^all\b/i.test(rest)) g = 'fill'; // "all weeks" fills down, it isn't a download
          a2.splice(i, 1, icon(g), rest); ch2 = true; i++;
          // Downloads are file actions, not the primary action: filled ones turn black.
          if (g === 'down' && props && filled(props.style)) {
            var np0 = {}; for (var k0 in props) np0[k0] = props[k0];
            np0.style = Object.assign({}, props.style, { background: '#111111', color: '#FFFFFF' });
            delete np0.style.backgroundColor;
            a2[1] = props = np0;
          }
          continue;
        }
        var y = noEmoji(v); if (y !== v) { a2[i] = y; ch2 = true; }
      }
      if (ch2) return React.createElement.apply(React, a2);
    }
    if (props && props.style && typeof props.style === 'object' && typeof type === 'string') {
      var st = props.style, t;
      if (memo && memo.has(st) && memo.get(st).type === type) t = memo.get(st).out;
      else { t = themeStyle(type, st); if (memo) memo.set(st, { type: type, out: t }); }
      var np = {}; for (var k in props) np[k] = props[k]; np.style = t;
      var args = Array.prototype.slice.call(arguments); args[1] = np;
      return orig.apply(React, args);
    }
    return orig.apply(React, arguments);
  };

  var css = document.createElement('style');
  css.textContent = [
    "html,body{background:" + CANVAS + " !important;color:" + INK + ";min-height:100vh;font-family:" + FONT + " !important;font-size:15px;color-scheme:light;font-variant-numeric:tabular-nums;}",
    "body,button,input,select,textarea{font-family:" + FONT + " !important;}",
    "button{font-size:inherit;}",
    "button:hover{filter:brightness(0.94);}",
    "button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,a:focus-visible{outline:2px solid " + INK + " !important;outline-offset:1px;}",
    "input,select,textarea{border-radius:3px !important;color:" + INK + ";}",
    "input:not([type=checkbox]):not([type=radio]):not([type=file]),select,textarea{min-height:30px;border:1px solid " + LINE + ";background:#fff;}",
    "input:hover,select:hover,textarea:hover{border-color:" + INK + ";}",
    "input:focus,select:focus,textarea:focus{border-color:" + INK + " !important;}",
    "input::placeholder,textarea::placeholder{color:" + FAINT + ";}",
    "input[type=checkbox],input[type=radio]{accent-color:" + RED + ";}",
    "table{border-collapse:collapse;}",
    "thead th{position:sticky;top:0;z-index:2;}",
    "th{color:" + INK + " !important;}",
    "tbody tr:hover{background:#FAF8F5 !important;}",
    "a{color:" + INK + ";}",
    "::selection{background:#FBE3E8;color:" + INK + ";}",
    "::-webkit-scrollbar{width:10px;height:10px;}",
    "::-webkit-scrollbar-thumb{background:" + LINE + ";border-radius:2px;}",
    "::-webkit-scrollbar-track{background:transparent;}",
    ".pb-wordmark{font-style:italic !important;letter-spacing:0 !important;}",
    ".mi-nav-btn:not(.active):hover{background:" + SECTION + " !important;filter:none;}",
    ".mi-row:hover{background:#FAF8F5;}"
  ].join('\n');
  document.head.appendChild(css);
  var fl = document.createElement('link');
  fl.rel = 'stylesheet';
  fl.href = 'https://fonts.googleapis.com/css2?family=Carlito:wght@400;700&display=swap';
  document.head.appendChild(fl);
})();
var pbh = React.createElement;
const {
  useState,
  useEffect,
  useMemo,
  useRef,
  Fragment
} = React;
const SUPA_URL = "https://snfedklqaalhwooqyzbf.supabase.co";
const SUPA_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNuZmVka2xxYWFsaHdvb3F5emJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI3ODQzMTcsImV4cCI6MjA5ODM2MDMxN30.yj9di1yRZXI5h7U-woNg-oe1EqyEQeRXAVTqgooNF4Y";
const SUPA_TABLE = "mi_planner_state";
const SUPA_ROW = "v2_main";
const SUPA_CRE = "v2_creatives";
const V1_MAIN = "default";
// Key-order-independent JSON, so a row read back from the store compares equal to the same data held here.
function canonJSON(v) {
  if (v === null || typeof v !== 'object') return JSON.stringify(v === undefined ? null : v);
  if (Array.isArray(v)) return '[' + v.map(function (x) { return x === undefined ? 'null' : canonJSON(x); }).join(',') + ']';
  return '{' + Object.keys(v).sort().filter(function (k) { return v[k] !== undefined && typeof v[k] !== 'function'; })
    .map(function (k) { return JSON.stringify(k) + ':' + canonJSON(v[k]); }).join(',') + '}';
}
const V1_CRE = "creatives";
const SUPA_HDRS = {
  "apikey": SUPA_KEY,
  "Authorization": "Bearer " + SUPA_KEY,
  "Content-Type": "application/json"
};
const XLSX_NPM = window.XLSX;
if (typeof window !== "undefined" && !window.storage) {
  var storagePrefix = "pointsbet-mi-planner:";
  window.storage = {
    get: async function (key) {
      var value = window.localStorage.getItem(storagePrefix + key);
      return value === null ? null : {
        value: value
      };
    },
    set: async function (key, value) {
      window.localStorage.setItem(storagePrefix + key, String(value));
    },
    delete: async function (key) {
      window.localStorage.removeItem(storagePrefix + key);
    }
  };
}
function localISO(d) {
  var y = d.getFullYear(),
    m = ('0' + (d.getMonth() + 1)).slice(-2),
    dd = ('0' + d.getDate()).slice(-2);
  return y + '-' + m + '-' + dd;
}
const TODAY = localISO(new Date());
function currentWeekSunday() {
  var d = new Date();
  d.setDate(d.getDate() - d.getDay());
  return localISO(d);
}
// Snap any date (ISO yyyy-mm-dd) back to the Sunday of that week.
// Keeps "Week Commencing" always a Sunday so day buckets stay aligned with their real dates.
function snapToSunday(iso) {
  if (!iso) return iso;
  var d = new Date(iso + 'T00:00:00');
  if (isNaN(d.getTime())) return iso;
  d.setDate(d.getDate() - d.getDay());
  return localISO(d);
}
const SV = "5";
const BUILD = "8 Dec 2026";
const BUILD_TIME = "9:32am AEDT";
const fmt = s => s ? s.split('-').reverse().join('/') : '—';
const fmtShort = s => s ? s.split('-').reverse().join('/').slice(0, 5) : '';
const CATS = ["AFL", "NRL", "NFL", "NBA", "MLB", "Racing", "Foxcatcher/StatMate", "World Cup", "Other"];
const CAT_ORDER = ["NRL", "AFL", "NFL", "NBA", "MLB", "Racing", "Foxcatcher/StatMate", "World Cup", "Other"];
const CAT_COL = {
  NRL: '#8E2C48',
  AFL: '#1F4E8C',
  NFL: '#013369',
  NBA: '#B4531F',
  MLB: '#0E6E74',
  Racing: '#1E6B45',
  'Foxcatcher/StatMate': '#9A6A0C',
  'World Cup': '#5B3F8C',
  Other: '#5E5A55'
};
const PLATFORMS = [{
  k: 'tv',
  label: '📺 TV'
}, {
  k: 'radio',
  label: '📻 Radio'
}, {
  k: 'ooh',
  label: 'Outdoor',
  libOnly: true
}];
const NETS = [{
  k: 'fox',
  label: 'Fox Footy',
  platform: 'tv',
  geo: 'National'
}, {
  k: 'espn',
  label: 'ESPN/Disney',
  platform: 'tv',
  geo: 'National'
}, {
  k: 'rdc',
  label: 'RDC',
  platform: 'tv',
  geo: 'National',
  customMI: true
}, {
  k: 'nine',
  label: 'Tapt Media',
  platform: 'radio',
  geo: 'NSW + QLD'
}, {
  k: 'sen',
  label: 'SEN Radio',
  platform: 'radio',
  geo: 'VIC / SA / TAS'
}, {
  k: 'triplem',
  label: 'Triple M',
  platform: 'radio',
  geo: 'Sydney metro'
}, {
  k: 'qms',
  label: 'QMS',
  platform: 'ooh',
  geo: 'Large format',
  customMI: true
}];
// An outdoor creative is one ticked for an outdoor network (QMS) and nothing else.
function libIsOutdoor(c) {
  var n = c && c.nets || {};
  return NETS.some(function (x) { return x.platform === 'ooh' && n[x.k]; });
}
function libOutdoorOnly(c) {
  var n = c && c.nets || {};
  return libIsOutdoor(c) && !NETS.some(function (x) { return x.platform !== 'ooh' && n[x.k]; });
}
// Library rows for a platform view: Outdoor shows outdoor creatives; TV and Radio leave out outdoor-only ones.
function libPlatformMatch(c, platform) {
  return platform === 'ooh' ? libIsOutdoor(c) : !libOutdoorOnly(c);
}
const ALL_NET_KEYS = NETS.map(function (n) {
  return n.k;
});
const BLANK_NETS = function () {
  var o = {};
  ALL_NET_KEYS.forEach(function (k) {
    o[k] = false;
  });
  return o;
}();
const BLANK = {
  keyNumber: '',
  title: '',
  dur: '30',
  cat: 'AFL',
  air: '',
  end: '',
  nets: {
    ...BLANK_NETS
  }
};
const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const DAY_L = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// One show type per sports code. ESPN can only split by code, so Live and Ancillary always ran the
// same keys and are now one bucket. The ids keep the old "Live" keys so saved weeks carry straight
// over; old Ancillary entries (nbaAnc, nflAnc, mlbAnc) are simply no longer read.
const US_SHOWTYPES = [
  { k: 'nbaLive', label: 'NBA', sport: 'NBA', tier: 'live', col: '#C8102E', tint: '#F4C7CE' },
  { k: 'nflLive', label: 'NFL', sport: 'NFL', tier: 'live', col: '#013369', tint: '#B9C6DA' },
  { k: 'mlbLive', label: 'MLB', sport: 'MLB', tier: 'live', col: '#0C7C59', tint: '#BFE3D5' },
  { k: 'other', label: 'Other Programming', sport: 'Other', tier: 'live', col: '#B58A00', tint: '#EFE1B3' }
];
const US_ALL_LABEL = 'ALL PROGRAMMING';
// Light tint per sport for each creative row in the ESPN export, plus a colour key under the title
const US_SPORT_FILL = { NFL: ['DCE6F2', 'NFL'], NBA: ['FADBD8', 'NBA'], MLB: ['D5F0E6', 'MLB'], Racing: ['DDF2DC', 'Racing'],
  FC: ['FDEBD0', 'Foxcatcher'], SM: ['E8DEF8', 'StatMate'], Other: ['EEEEEE', 'Other'] };
// David's rule: every rotation % ends in 0 or 5. Each key in a rotation keeps at least 5%, the rest goes
// to the largest remainders (ties to the bigger share, then the key number), so a column still adds to
// 100. A rotation that doesn't add to 100 is rounded key by key. The MI skill's script rounds the same way.
function usRound5(rot, keyOf) {
  var ids = Object.keys(rot).filter(function (id) { return (parseFloat(rot[id]) || 0) > 0; });
  var val = {}, pct = {}, sum = 0;
  ids.forEach(function (id) { val[id] = parseFloat(rot[id]); sum += val[id]; pct[id] = Math.max(5, Math.floor((val[id] + 1e-9) / 5) * 5); });
  var cmpKey = function (a, b) { var x = keyOf(a), y = keyOf(b); return x < y ? -1 : x > y ? 1 : 0; };
  if (Math.abs(sum - 100) <= 0.5) {
    var left = 100 - ids.reduce(function (t, id) { return t + pct[id]; }, 0);
    while (left > 0) {
      ids.sort(function (a, b) { return ((val[b] - pct[b]) - (val[a] - pct[a])) || (val[b] - val[a]) || cmpKey(a, b); });
      pct[ids[0]] += 5; left -= 5;
    }
    while (left < 0) {
      var over = ids.filter(function (id) { return pct[id] > 5; });
      if (!over.length) break;
      over.sort(function (a, b) { return ((val[a] - pct[a]) - (val[b] - pct[b])) || (val[a] - val[b]) || cmpKey(a, b); });
      pct[over[0]] -= 5; left += 5;
    }
  } else {
    ids.forEach(function (id) { pct[id] = Math.max(5, Math.floor(val[id] / 5 + 0.5) * 5); });
  }
  var out = {};
  ids.forEach(function (id) { out[id] = String(pct[id]); });
  return out;
}
function usSportOf(c) {
  var key = String(c.keyNumber || ''), t = (key + ' ' + (c.title || '')).toUpperCase();
  if (c.cat === 'Foxcatcher/StatMate') return (/^SM/.test(key.toUpperCase()) || t.indexOf('STATMATE') >= 0) ? 'SM' : 'FC';
  if (c.cat === 'NFL' || c.cat === 'NBA' || c.cat === 'MLB' || c.cat === 'Racing') return c.cat;
  if (/^SM/i.test(key)) return 'SM';
  if (/^FXC/i.test(key)) return 'FC';
  if (t.indexOf('NFL') >= 0) return 'NFL';
  if (t.indexOf('NBA') >= 0) return 'NBA';
  if (t.indexOf('MLB') >= 0) return 'MLB';
  if (/^PB\d\dR/i.test(key) || t.indexOf('RACING') >= 0) return 'Racing';
  return 'Other';
}
const US_SPORT_ORDER = ['NFL', 'NBA', 'MLB', 'Racing', 'Foxcatcher/StatMate', 'AFL', 'NRL', 'World Cup', 'Other'];
const RDC_DAYPARTS = [{
  k: 'morning',
  label: 'Morning Programming',
  time: '8am-11am AEST/AEDT',
  booked: function () {
    return '2.5 minutes';
  }
}, {
  k: 'liveRaceday',
  label: 'Live Raceday Broadcast',
  time: '11am - 6:00pm AEST/AEDT',
  booked: function (d) {
    return d === 'sat' ? '2 minutes' : '2.5 minutes';
  }
}, {
  k: 'liveRacenight',
  label: 'Live Racenight Broadcast',
  time: 'Start of Live racenight \u2013 until the conclusion',
  booked: function () {
    return '1min';
  },
  daysOnly: ['thu', 'fri']
}, {
  k: 'evening',
  label: 'Evening Programing',
  time: '6:00pm - 11:00pm AEST/AEDT',
  booked: function () {
    return '2.5 minutes';
  }
}, {
  k: 'lateNight',
  label: 'Late Night Programming',
  time: '11pm - 8am : RG Advertising',
  booked: function () {
    return 'BONUS';
  }
}];
const RDC_DP_COL = {
  morning: '#111111',
  liveRaceday: '#111111',
  liveRacenight: '#111111',
  evening: '#111111',
  lateNight: '#5E5A55'
};
function ordinal(n) {
  var s = ['th', 'st', 'nd', 'rd'],
    v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
var FULL_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function fmtRDC(ds) {
  if (!ds) return '';
  var d = new Date(ds + 'T00:00:00');
  return FULL_DAYS[d.getDay()] + ' ' + ordinal(d.getDate()) + ' ' + MONTH_NAMES[d.getMonth()] + ' ' + d.getFullYear();
}
function addDaysISO(iso, n) {
  var d = new Date(iso + 'T00:00:00');
  d.setDate(d.getDate() + n);
  var y = d.getFullYear(),
    m = ('0' + (d.getMonth() + 1)).slice(-2),
    dd = ('0' + d.getDate()).slice(-2);
  return y + '-' + m + '-' + dd;
}
function getDueDate(wcStr, di) {
  var d = new Date(wcStr + 'T00:00:00');
  d.setDate(d.getDate() + (di <= 2 ? -4 : -2));
  return d.toISOString().split('T')[0];
}
function stripDur(t) {
  return t ? t.replace(/\s*:?\d+s?\s*$/, '').trim() : '';
}
function getXLSX() {
  return typeof window !== 'undefined' && window.__xlsxStyleLoaded && window.XLSX ? window.XLSX : XLSX_NPM;
}
// Parse booked labels ("2.5 minutes","1min","30 seconds") to total seconds; null for non-numeric (BONUS)
function parseBooked(label) {
  if (!label) return null;
  var s = String(label).toLowerCase();
  if (s.indexOf('bonus') >= 0) return null;
  var m = s.match(/([\d.]+)\s*min/);
  if (m) return Math.round(parseFloat(m[1]) * 60);
  var sec = s.match(/([\d.]+)\s*sec/);
  if (sec) return Math.round(parseFloat(sec[1]));
  var n = s.match(/([\d.]+)/);
  return n ? Math.round(parseFloat(n[1])) : null;
}
function fmtSecs(sec) {
  if (sec == null) return '';
  if (sec < 60) return sec + 's';
  var m = sec / 60;
  return (m === Math.floor(m) ? m : m.toFixed(1).replace(/\.0$/, '')) + 'min' + (sec % 60 ? ' ' + sec % 60 + 's' : '');
}
function spotDur(spot, creatives) {
  for (var i = 0; i < creatives.length; i++) {
    if (creatives[i].keyNumber === spot.k) return parseInt(creatives[i].dur) || 0;
  }
  return 0;
}
function spotQty(spot) {
  var q = parseInt(spot.q);
  return q > 0 ? q : spot.k ? 1 : 0;
}
function dpTotalSecs(spots, creatives) {
  if (!spots) return 0;
  return spots.reduce(function (s, sp) {
    return s + spotQty(sp) * spotDur(sp, creatives);
  }, 0);
}
function initRdcWeek() {
  var w = {};
  DAYS.forEach(function (day) {
    w[day] = {};
    RDC_DAYPARTS.forEach(function (dp) {
      if (dp.daysOnly && !dp.daysOnly.includes(day)) return;
      w[day][dp.k] = [];
    });
  });
  return w;
}
const getWeekDates = function (wc) {
  try {
    return DAYS.map(function (_, i) {
      var d = new Date(wc);
      d.setDate(d.getDate() + i);
      return d.toISOString().split('T')[0];
    });
  } catch (e) {
    return DAYS.map(function () {
      return '';
    });
  }
};
const dayEnabled = function (c, date) {
  if (!date) return false;
  return (c.air || '0000-00-00') <= date && date <= (c.end || '9999-12-31');
};
const clamp = function (v) {
  return v === '' ? '' : String(Math.max(0, Math.min(100, parseInt(v) || 0)));
};
function weeklyState(nr, em) {
  if (!nr || !em) return {
    val: '',
    mix: false
  };
  var en = DAYS.filter(function (d) {
    return em[d];
  });
  if (!en.length) return {
    val: '',
    mix: false
  };
  var vals = en.map(function (d) {
    return nr[d] || '';
  }).filter(function (v) {
    return v !== '';
  });
  if (!vals.length) return {
    val: '',
    mix: false
  };
  var f = vals[0];
  if (vals.length === en.length && vals.every(function (v) {
    return v === f;
  })) return {
    val: f,
    mix: false
  };
  return {
    val: '',
    mix: true
  };
}
function cStatus(c) {
  if (!c) return 'active';
  if (c.end && c.end < TODAY) return 'expired';
  if (c.air && c.air > TODAY) return 'upcoming';
  if (c.end && (new Date(c.end) - new Date(TODAY)) / 864e5 <= 7) return 'expiring';
  return 'active';
}
var ST = {
  expired: {
    bg: '#f3f4f6',
    tx: '#9ca3af',
    badge: 'Expired'
  },
  upcoming: {
    bg: '#dbeafe',
    tx: '#1e40af',
    badge: 'Not yet live'
  },
  expiring: {
    bg: '#fef3c7',
    tx: '#92400e',
    badge: 'Expiring soon'
  },
  active: {
    bg: '#fff',
    tx: '#111827',
    badge: null
  }
};
var TH = {
  padding: '6px 8px',
  textAlign: 'left',
  fontSize: 11,
  fontWeight: 700,
  color: '#374151',
  borderBottom: '1px solid #e5e7eb',
  whiteSpace: 'nowrap',
  backgroundColor: '#f9fafb'
};
var TD = {
  padding: '6px 8px',
  fontSize: 12,
  verticalAlign: 'middle'
};
function totStyle(v) {
  if (v === 100) return {
    co: '#166534',
    bg: '#dcfce7',
    bo: '#86efac'
  };
  if (v > 0) return {
    co: '#991b1b',
    bg: '#fee2e2',
    bo: '#fca5a5'
  };
  return {
    co: '#9ca3af',
    bg: '#f9fafb',
    bo: '#e5e7eb'
  };
}
function CatBadge(props) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      padding: '1px 6px',
      borderRadius: 8,
      backgroundColor: CAT_COL[props.cat] + '22',
      color: CAT_COL[props.cat],
      fontWeight: 700,
      border: '1px solid ' + CAT_COL[props.cat] + '44'
    }
  }, props.cat);
}
const DEFAULT_EMAILS = {
  fox: {
    to: 'Fiorella.Alvarez@foxtel.com.au',
    cc: 'Caterina.Imbro@foxtel.com.au,FoxtelMediaTraffic@foxtel.com.au',
    subject: 'PointsBet \u2014 Fox Footy Material Instructions WC [WC_DATE]',
    body: 'Hi Fiorella,\n\nPlease find attached the Material Instructions for the week commencing [WC_DATE].\n\nRegards'
  },
  espn: {
    to: 'Krista.Jenkins@disney.com',
    cc: 'Peter.X.Pavlakis@disney.com',
    subject: 'PointsBet \u2014 ESPN/Disney Material Instructions WC [WC_DATE]',
    body: 'Hi Krista,\n\nPlease find attached the Material Instructions for the week commencing [WC_DATE].\n\nRegards'
  },
  rdc: {
    to: 'LBateman@racing.com',
    cc: 'SMiller@racing.com',
    subject: 'PointsBet \u2014 RDC Material Instructions WC [WC_DATE]',
    body: 'Hi Lucy,\n\nPlease find attached the Material Instructions for the week commencing [WC_DATE].\n\nSome material will need to be fed through over the coming days.\n\nRegards'
  },
  nine: {
    to: '',
    cc: '',
    subject: 'PointsBet \u2014 Tapt Media Material Instructions WC [WC_DATE]',
    body: 'Hi,\n\nPlease find attached the Material Instructions for the week commencing [WC_DATE].\n\nRegards'
  },
  sen: {
    to: 'sophie.healy@sen.com.au,darcy.kennelly@sen.com.au',
    cc: '',
    subject: 'PointsBet \u2014 SEN Radio Material Instructions WC [WC_DATE]',
    body: 'Hi Sophie and Darcy,\n\nPlease find attached the Material Instructions for the week commencing [WC_DATE].\n\nRegards'
  },
  triplem: {
    to: 'stella.dakin@sca.com.au,samantha.valk@sca.com.au',
    cc: '',
    subject: 'PointsBet \u2014 Triple M Material Instructions WC [WC_DATE]',
    body: 'Hi Stella and Sam,\n\nPlease find attached the Material Instructions for the week commencing [WC_DATE].\n\nRegards'
  }
};
const DEFAULTS = [{
  id: 1,
  keyNumber: "PB26NS1FN30C1",
  title: "NRL Origin G1 - First Try NSW :30",
  dur: "30",
  cat: "NRL",
  air: "",
  end: "2026-05-27",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 2,
  keyNumber: "PB26NS1FN15C1",
  title: "NRL Origin G1 - First Try NSW :15",
  dur: "15",
  cat: "NRL",
  air: "",
  end: "2026-05-27",
  nets: {
    fox: true,
    espn: true,
    rdc: false,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 3,
  keyNumber: "PB26NS1FQ30C1",
  title: "NRL Origin G1 - First Try QLD :30",
  dur: "30",
  cat: "NRL",
  air: "",
  end: "2026-05-27",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 4,
  keyNumber: "PB26NS1FQ15C1",
  title: "NRL Origin G1 - First Try QLD :15",
  dur: "15",
  cat: "NRL",
  air: "",
  end: "2026-05-27",
  nets: {
    fox: true,
    espn: true,
    rdc: false,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 5,
  keyNumber: "PB26AP11R30C1",
  title: "AFL Pull Em R11 :30",
  dur: "30",
  cat: "AFL",
  air: "",
  end: "2026-05-25",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 6,
  keyNumber: "PB26AP11R15C1",
  title: "AFL Pull Em R11 :15",
  dur: "15",
  cat: "AFL",
  air: "",
  end: "2026-05-25",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 7,
  keyNumber: "PB26AP12R30C1",
  title: "AFL Pull Em R12 :30",
  dur: "30",
  cat: "AFL",
  air: "2026-05-28",
  end: "2026-06-01",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 8,
  keyNumber: "PB26AP12R15C1",
  title: "AFL Pull Em R12 :15",
  dur: "15",
  cat: "AFL",
  air: "2026-05-28",
  end: "2026-06-01",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 27,
  keyNumber: "PB26AP13R30C1",
  title: "AFL Pull Em R13 :30",
  dur: "30",
  cat: "AFL",
  air: "2026-05-31",
  end: "2026-06-07",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 28,
  keyNumber: "PB26AP13R15C1",
  title: "AFL Pull Em R13 :15",
  dur: "15",
  cat: "AFL",
  air: "2026-05-31",
  end: "2026-06-07",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 9,
  keyNumber: "PB25BNSAF30C3",
  title: "SHAQ-5 Boys Night StatMate AFL Finals 1 :30",
  dur: "30",
  cat: "AFL",
  air: "",
  end: "",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 10,
  keyNumber: "PB25EKAFL30C3",
  title: "SHAQ-5 Esky Lock Screen AFL Nick Daicos :30",
  dur: "30",
  cat: "AFL",
  air: "",
  end: "",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 11,
  keyNumber: "PB25EKAFG30C3",
  title: "SHAQ-5 Esky Lock Screen AFL Bailey Smith :30",
  dur: "30",
  cat: "AFL",
  air: "",
  end: "",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 12,
  keyNumber: "PB26NBP3P30C1",
  title: "NBA Pull Em Playoffs R3 :30",
  dur: "30",
  cat: "NBA",
  air: "",
  end: "2026-06-02",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 29,
  keyNumber: "PB26NBF1P30C1",
  title: "NBA Pull Em Finals 1 :30",
  dur: "30",
  cat: "NBA",
  air: "2026-06-04",
  end: "2026-07-01",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 13,
  keyNumber: "PB26FNB3P30C1",
  title: "SHAQ-5 Brand Fridge NBA Playoffs R3 :30",
  dur: "30",
  cat: "NBA",
  air: "",
  end: "",
  nets: {
    fox: true,
    espn: true,
    rdc: false,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 30,
  keyNumber: "PB26SNB1F30C1",
  title: "Shopping 5 for $25 NBA Finals 1 :30",
  dur: "30",
  cat: "NBA",
  air: "2026-06-04",
  end: "2026-07-01",
  nets: {
    fox: true,
    espn: true,
    rdc: false,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 14,
  keyNumber: "PB26SNB3P30C1",
  title: "Shopping 5 for $25 NBA Playoffs R3 :30",
  dur: "30",
  cat: "NBA",
  air: "",
  end: "",
  nets: {
    fox: true,
    espn: true,
    rdc: false,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 15,
  keyNumber: "PB26BNB3P30C1",
  title: "SHAQ-5 Boys Night StatMate NBA Playoffs R3 :30",
  dur: "30",
  cat: "NBA",
  air: "",
  end: "",
  nets: {
    fox: true,
    espn: true,
    rdc: false,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 31,
  keyNumber: "PB26BNB1F30C1",
  title: "SHAQ-5 Boys Night StatMate NBA Finals 1 :30",
  dur: "30",
  cat: "NBA",
  air: "2026-06-04",
  end: "2026-07-01",
  nets: {
    fox: true,
    espn: true,
    rdc: false,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 16,
  keyNumber: "PB26ENB3P30C1",
  title: "SHAQ-5 Esky Lock Screen NBA Playoffs R3 :30",
  dur: "30",
  cat: "NBA",
  air: "",
  end: "",
  nets: {
    fox: true,
    espn: true,
    rdc: false,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 32,
  keyNumber: "PB26ENB1F30C1",
  title: "SHAQ-5 Esky Lock Screen NBA Finals 1 :30",
  dur: "30",
  cat: "NBA",
  air: "2026-06-04",
  end: "2026-07-01",
  nets: {
    fox: true,
    espn: true,
    rdc: false,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 17,
  keyNumber: "PB25NBAMP15C4",
  title: "NBA More Points Prop Lines Promo :15",
  dur: "15",
  cat: "NBA",
  air: "",
  end: "",
  nets: {
    fox: true,
    espn: true,
    rdc: false,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 33,
  keyNumber: "PB26FRMLB30C5",
  title: "Fridge MLB 2026 :30",
  dur: "30",
  cat: "MLB",
  air: "",
  end: "",
  nets: {
    fox: true,
    espn: true,
    rdc: false,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 34,
  keyNumber: "PB26EKMLB30C5",
  title: "Esky Lock Screen MLB 2026 :30",
  dur: "30",
  cat: "MLB",
  air: "",
  end: "",
  nets: {
    fox: true,
    espn: true,
    rdc: false,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 18,
  keyNumber: "PB25FRRA30C4",
  title: "SHAQ-5 Brand Fridge Racing :30",
  dur: "30",
  cat: "Racing",
  air: "",
  end: "",
  nets: {
    fox: false,
    espn: false,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 19,
  keyNumber: "PB25SDBMB30C4",
  title: "Beast Mode Generic Brand :30",
  dur: "30",
  cat: "Racing",
  air: "",
  end: "",
  nets: {
    fox: false,
    espn: false,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 20,
  keyNumber: "PB25SHRCB30C4",
  title: "Racing 5for25 Shopping :30",
  dur: "30",
  cat: "Racing",
  air: "",
  end: "",
  nets: {
    fox: false,
    espn: false,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 21,
  keyNumber: "PB25REXM15C3",
  title: "Racing Exclusive Markets :15",
  dur: "15",
  cat: "Racing",
  air: "",
  end: "",
  nets: {
    fox: false,
    espn: false,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 22,
  keyNumber: "PB26RCBMS15C1",
  title: "RDC Beast Mode 27/05 (Today) :15",
  dur: "15",
  cat: "Racing",
  air: "2026-05-27",
  end: "2026-05-27",
  nets: {
    fox: false,
    espn: false,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 23,
  keyNumber: "PB26RCBMT15C1",
  title: "RDC Beast Mode 27/05 (ON NOW) :15",
  dur: "15",
  cat: "Racing",
  air: "2026-05-27",
  end: "2026-05-27",
  nets: {
    fox: false,
    espn: false,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 24,
  keyNumber: "FXC26BRPA30",
  title: "Follow Foxcatcher :30",
  dur: "30",
  cat: "Foxcatcher/StatMate",
  air: "",
  end: "",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 25,
  keyNumber: "SM26AFLN30A",
  title: "StatMate AFL 2026 Update :30",
  dur: "30",
  cat: "Foxcatcher/StatMate",
  air: "",
  end: "",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 26,
  keyNumber: "SM26NRLN30A",
  title: "StatMate NRL 2026 Update :30",
  dur: "30",
  cat: "Foxcatcher/StatMate",
  air: "",
  end: "",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 35,
  keyNumber: "PBET0226-15-2-JZ",
  title: "Pull 'Em :15",
  dur: "15",
  cat: "Other",
  air: "2026-03-12",
  end: "2026-05-06",
  nets: {
    fox: false,
    espn: false,
    rdc: false,
    nine: false,
    sen: true,
    triplem: false
  }
}, {
  id: 36,
  keyNumber: "PBET0525-15-1-JZ",
  title: "5 for 25 :15",
  dur: "15",
  cat: "Other",
  air: "2026-05-07",
  end: "",
  nets: {
    fox: false,
    espn: false,
    rdc: false,
    nine: false,
    sen: true,
    triplem: false
  }
}, {
  id: 37,
  keyNumber: "PB20052026",
  title: "Triple M Commercial :30",
  dur: "30",
  cat: "Other",
  air: "2026-05-21",
  end: "2026-05-26",
  nets: {
    fox: false,
    espn: false,
    rdc: false,
    nine: false,
    sen: false,
    triplem: true
  }
}, {
  id: 38,
  keyNumber: "3PBE120226D",
  title: "Triple M Live Read :30",
  dur: "30",
  cat: "Other",
  air: "2026-02-27",
  end: "",
  nets: {
    fox: false,
    espn: false,
    rdc: false,
    nine: false,
    sen: false,
    triplem: true
  }
}, {
  id: 39,
  keyNumber: "PB190526B",
  title: "State of Origin Promo B :30",
  dur: "30",
  cat: "NRL",
  air: "2026-05-19",
  end: "2026-05-27",
  nets: {
    fox: false,
    espn: false,
    rdc: false,
    nine: true,
    sen: false,
    triplem: false
  }
}, {
  id: 40,
  keyNumber: "PB190526A",
  title: "State of Origin Promo A :30",
  dur: "30",
  cat: "NRL",
  air: "2026-05-19",
  end: "2026-05-27",
  nets: {
    fox: false,
    espn: false,
    rdc: false,
    nine: true,
    sen: false,
    triplem: false
  }
}, {
  id: 41,
  keyNumber: "PB190526L1",
  title: "State of Origin Live Read :45",
  dur: "45",
  cat: "NRL",
  air: "2026-05-19",
  end: "2026-05-27",
  nets: {
    fox: false,
    espn: false,
    rdc: false,
    nine: true,
    sen: false,
    triplem: false
  }
}, {
  id: 42,
  keyNumber: "3PBE300326A",
  title: "Nine Radio Generic Commercial :30",
  dur: "30",
  cat: "Other",
  air: "2026-05-28",
  end: "2026-05-31",
  nets: {
    fox: false,
    espn: false,
    rdc: false,
    nine: true,
    sen: false,
    triplem: false
  }
}, {
  id: 43,
  keyNumber: "PB190226L2",
  title: "Nine Radio Generic Live Read :45",
  dur: "45",
  cat: "Other",
  air: "2026-05-28",
  end: "2026-05-31",
  nets: {
    fox: false,
    espn: false,
    rdc: false,
    nine: true,
    sen: false,
    triplem: false
  }
}, {
  id: 44,
  keyNumber: "PB26WCPA30C1",
  title: "W-CUP - Pull 'Em 1 :30",
  dur: "30",
  cat: "World Cup",
  air: "2026-06-07",
  end: "2026-07-16",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 45,
  keyNumber: "PB26WCPA15C1",
  title: "W-CUP - Pull 'Em 1 :15",
  dur: "15",
  cat: "World Cup",
  air: "2026-06-07",
  end: "2026-07-16",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 46,
  keyNumber: "PB26AP14R30C1",
  title: "AFL Pull Em R14 :30",
  dur: "30",
  cat: "AFL",
  air: "2026-06-07",
  end: "2026-06-13",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}, {
  id: 47,
  keyNumber: "PB26AP14R15C1",
  title: "AFL Pull Em R14 :15",
  dur: "15",
  cat: "AFL",
  air: "2026-06-07",
  end: "2026-06-13",
  nets: {
    fox: true,
    espn: true,
    rdc: true,
    nine: false,
    sen: false,
    triplem: false
  }
}];
function PlatformBar(props) {
  var platform = props.platform,
    setPlatform = props.setPlatform,
    platformNets = props.platformNets;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginBottom: 16,
      padding: '10px 14px',
      backgroundColor: '#f9fafb',
      borderRadius: 8,
      border: '1px solid #e5e7eb'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: '#6b7280',
      marginRight: 4
    }
  }, "Platform:"), PLATFORMS.filter(function (p) { return !p.libOnly || props.lib; }).map(function (p) {
    return /*#__PURE__*/React.createElement("button", {
      key: p.k,
      onClick: function () {
        setPlatform(p.k);
      },
      style: {
        padding: '5px 18px',
        border: 'none',
        borderRadius: 20,
        cursor: 'pointer',
        fontSize: 13,
        fontWeight: platform === p.k ? 700 : 500,
        backgroundColor: platform === p.k ? '#111827' : '#fff',
        color: platform === p.k ? '#fff' : '#6b7280',
        boxShadow: platform === p.k ? 'none' : '0 0 0 1px #e5e7eb'
      }
    }, p.label);
  }));
}
function NetToggle(props) {
  var val = props.val,
    onChange = props.onChange,
    nets = props.nets;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      border: '1px solid #d1d5db',
      borderRadius: 6,
      overflow: 'hidden'
    }
  }, nets.map(function (n) {
    return /*#__PURE__*/React.createElement("button", {
      key: n.k,
      onClick: function () {
        onChange(n.k);
      },
      style: {
        padding: '5px 12px',
        border: 'none',
        cursor: 'pointer',
        fontSize: 12,
        fontWeight: val === n.k ? 700 : 400,
        backgroundColor: val === n.k ? '#1d4ed8' : '#fff',
        color: val === n.k ? '#fff' : '#374151',
        borderRight: '1px solid #d1d5db'
      }
    }, n.label);
  }));
}
function CreativeRows(props) {
  var c = props.c,
    weekDates = props.weekDates,
    planNet = props.planNet,
    activeNote = props.activeNote,
    setActiveNote = props.setActiveNote;
  var getDR = props.getDR,
    setDR = props.setDR,
    setWeekly = props.setWeekly,
    getNote = props.getNote,
    setNote = props.setNote,
    hasAnyNote = props.hasAnyNote;
  var ss = ST[cStatus(c)],
    em = {};
  DAYS.forEach(function (d, i) {
    em[d] = dayEnabled(c, weekDates[i] || '');
  });
  var fnr = {};
  DAYS.forEach(function (d) {
    fnr[d] = getDR(c.id, planNet, d);
  });
  var ws = weeklyState(fnr, em),
    noteOpen = activeNote === c.id,
    anyNote = hasAnyNote(c.id);
  return /*#__PURE__*/React.createElement(Fragment, null, /*#__PURE__*/React.createElement("tr", {
    style: {
      backgroundColor: ss.bg,
      borderBottom: noteOpen ? 'none' : '1px solid #e5e7eb',
      color: ss.tx
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      ...TD,
      fontFamily: 'monospace',
      fontWeight: 700,
      fontSize: 10,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, c.keyNumber, ss.badge && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 8,
      marginLeft: 3,
      padding: '1px 3px',
      borderRadius: 5,
      backgroundColor: 'rgba(0,0,0,0.08)'
    }
  }, ss.badge), anyNote && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      width: 6,
      height: 6,
      borderRadius: '50%',
      backgroundColor: '#f59e0b',
      marginLeft: 4,
      verticalAlign: 'middle'
    }
  })), /*#__PURE__*/React.createElement("td", {
    style: {
      ...TD,
      fontSize: 11,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    title: c.note ? (c.title + ' \u2014 NOTE: ' + c.note) : c.title
  }, c.title, c.note ? /*#__PURE__*/React.createElement("span", { title: c.note, style: { marginLeft: 5, fontSize: 9, color: '#b45309', fontWeight: 700 } }, '\uD83D\uDCDD') : null), /*#__PURE__*/React.createElement("td", {
    style: {
      ...TD,
      textAlign: 'center',
      fontSize: 11
    }
  }, ":", c.dur), /*#__PURE__*/React.createElement("td", {
    style: {
      ...TD,
      fontSize: 10
    }
  }, c.air ? fmt(c.air) : '—'), /*#__PURE__*/React.createElement("td", {
    style: {
      ...TD,
      fontSize: 10
    }
  }, c.end ? fmt(c.end) : 'Ongoing'), /*#__PURE__*/React.createElement("td", {
    style: {
      ...TD,
      padding: 3,
      textAlign: 'center',
      backgroundColor: '#f0f9ff'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: 0,
    max: 100,
    value: ws.mix ? '' : ws.val,
    onChange: function (e) {
      setWeekly(c.id, planNet, e.target.value, em);
    },
    style: {
      width: 50,
      textAlign: 'center',
      border: '1px solid #93c5fd',
      borderRadius: 4,
      padding: '2px',
      fontSize: 12,
      backgroundColor: '#fff'
    },
    placeholder: ws.mix ? 'MIX' : '%'
  })), DAYS.map(function (day, i) {
    var en = em[day],
      val = getDR(c.id, planNet, day),
      note = getNote(c.id, day);
    return /*#__PURE__*/React.createElement("td", {
      key: day,
      style: {
        ...TD,
        padding: 3,
        textAlign: 'center',
        position: 'relative',
        backgroundColor: en ? 'transparent' : '#f4f4f5'
      }
    }, en ? /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: 0,
      max: 100,
      value: val,
      onChange: function (e) {
        setDR(c.id, planNet, day, e.target.value);
      },
      style: {
        width: 42,
        textAlign: 'center',
        border: '1px solid #d1d5db',
        borderRadius: 4,
        padding: '2px',
        fontSize: 12,
        backgroundColor: '#fff'
      },
      placeholder: "%"
    }), /*#__PURE__*/React.createElement("span", {
      onClick: function () {
        setActiveNote(noteOpen ? null : c.id);
      },
      title: note || 'Add note',
      style: {
        position: 'absolute',
        top: 2,
        right: 0,
        width: 7,
        height: 7,
        borderRadius: '50%',
        cursor: 'pointer',
        display: 'inline-block',
        backgroundColor: note ? '#f59e0b' : val ? '#e5e7eb' : 'transparent',
        border: val && !note ? '1px solid #d1d5db' : 'none'
      }
    })) : /*#__PURE__*/React.createElement("span", {
      style: {
        color: '#d1d5db',
        fontSize: 13
      }
    }, "—"));
  })), noteOpen && /*#__PURE__*/React.createElement("tr", {
    style: {
      backgroundColor: '#fffbeb',
      borderBottom: '1px solid #fde68a'
    }
  }, /*#__PURE__*/React.createElement("td", {
    colSpan: 13,
    style: {
      padding: '8px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: '#92400e',
      whiteSpace: 'nowrap',
      marginRight: 4
    }
  }, "📝 ", c.keyNumber, ":"), DAYS.map(function (day, i) {
    var en = dayEnabled(c, weekDates[i] || ''),
      nv = getNote(c.id, day);
    if (!en && !nv) return null;
    return /*#__PURE__*/React.createElement("div", {
      key: day,
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 3
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontWeight: 600,
        color: en ? '#92400e' : '#9ca3af',
        whiteSpace: 'nowrap'
      }
    }, DAY_L[i], ":"), /*#__PURE__*/React.createElement("input", {
      type: "text",
      value: nv,
      onChange: function (e) {
        setNote(c.id, day, e.target.value);
      },
      placeholder: en ? 'Add note…' : '',
      disabled: !en,
      style: {
        width: 150,
        border: '1px solid #fbbf24',
        borderRadius: 4,
        padding: '2px 6px',
        fontSize: 11,
        backgroundColor: en ? '#fff' : '#f9fafb',
        color: en ? '#111' : '#9ca3af'
      }
    }));
  }), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      setActiveNote(null);
    },
    style: {
      marginLeft: 'auto',
      fontSize: 11,
      color: '#92400e',
      background: 'none',
      border: '1px solid #fbbf24',
      borderRadius: 4,
      padding: '2px 10px',
      cursor: 'pointer',
      fontWeight: 700
    }
  }, "Done")))));
}
function PlannerRows(props) {
  var grouped = props.grouped,
    weekDates = props.weekDates,
    rots = props.rots,
    notes = props.notes;
  var planNet = props.planNet,
    activeNote = props.activeNote,
    setActiveNote = props.setActiveNote,
    setRots = props.setRots,
    setNotes = props.setNotes;
  function getDR(id, net, day) {
    return rots[id] && rots[id][net] ? rots[id][net][day] || '' : '';
  }
  function getNote(id, day) {
    return notes[id] ? notes[id][day] || '' : '';
  }
  function setDR(id, net, day, val) {
    var v = clamp(val);
    setRots(function (p) {
      var r = {
        ...p
      };
      r[id] = {
        ...r[id]
      };
      r[id][net] = {
        ...(r[id][net] || {}),
        [day]: v
      };
      return r;
    });
  }
  function setWeekly(id, net, val, em) {
    var v = clamp(val);
    var cur = rots[id] && rots[id][net] || {};
    var upd = {
      ...cur
    };
    DAYS.forEach(function (d) {
      if (em[d]) upd[d] = v;
    });
    setRots(function (p) {
      return {
        ...p,
        [id]: {
          ...p[id],
          [net]: upd
        }
      };
    });
  }
  function setNote(id, day, text) {
    setNotes(function (p) {
      return {
        ...p,
        [id]: {
          ...(p[id] || {}),
          [day]: text
        }
      };
    });
  }
  function hasAnyNote(id) {
    return DAYS.some(function (d) {
      return !!getNote(id, d);
    });
  }
  var cats = CAT_ORDER.filter(function (cat) {
    return grouped[cat] && grouped[cat].length;
  });
  if (!cats.length) return null;
  return /*#__PURE__*/React.createElement(Fragment, null, cats.map(function (cat) {
    return /*#__PURE__*/React.createElement(Fragment, {
      key: cat
    }, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
      colSpan: 13,
      style: {
        padding: '5px 8px',
        backgroundColor: CAT_COL[cat] + '15',
        borderTop: '2px solid ' + CAT_COL[cat] + '55'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 800,
        color: CAT_COL[cat],
        textTransform: 'uppercase',
        letterSpacing: '0.06em'
      }
    }, cat))), grouped[cat].map(function (c) {
      return /*#__PURE__*/React.createElement(CreativeRows, {
        key: c.id,
        c: c,
        weekDates: weekDates,
        planNet: planNet,
        activeNote: activeNote,
        setActiveNote: setActiveNote,
        getDR: getDR,
        setDR: setDR,
        setWeekly: setWeekly,
        getNote: getNote,
        setNote: setNote,
        hasAnyNote: hasAnyNote
      });
    }));
  }));
}
function RdcDaySection(props) {
  var dp = props.dp,
    rdcDay = props.rdcDay,
    spots = props.spots,
    creatives = props.creatives,
    weekDates = props.weekDates;
  var rdcCreatives = props.rdcCreatives,
    onAdd = props.onAdd,
    onRemove = props.onRemove,
    onKey = props.onKey,
    onField = props.onField;
  var copySources = props.copySources,
    onCopyFrom = props.onCopyFrom;
  var booked = dp.booked(rdcDay);
  var colr = RDC_DP_COL[dp.k] || '#374151';
  var bookedSecs = parseBooked(booked);
  var usedSecs = dpTotalSecs(spots, creatives);
  var tally = null;
  if (bookedSecs != null) {
    var st = usedSecs === bookedSecs ? {
      bg: '#dcfce7',
      co: '#166534',
      ic: '✓'
    } : usedSecs > bookedSecs ? {
      bg: '#fee2e2',
      co: '#991b1b',
      ic: '⚠'
    } : {
      bg: '#fef9c3',
      co: '#854d0e',
      ic: ''
    };
    tally = {
      st: st,
      text: fmtSecs(usedSecs) + ' / ' + fmtSecs(bookedSecs)
    };
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20,
      border: '1px solid #e5e7eb',
      borderRadius: 8,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      backgroundColor: colr,
      color: '#fff',
      padding: '8px 14px',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 13
    }
  }, dp.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      opacity: 0.8
    }
  }, dp.time), tally && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      backgroundColor: tally.st.bg,
      color: tally.st.co,
      padding: '2px 10px',
      borderRadius: 12
    }
  }, tally.st.ic, " ", tally.text), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 12,
      fontWeight: 700,
      backgroundColor: 'rgba(255,255,255,0.2)',
      padding: '2px 10px',
      borderRadius: 12
    }
  }, booked)), spots.length > 0 && /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      backgroundColor: '#f9fafb'
    }
  }, /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      width: 200
    }
  }, "Creative"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      width: 70,
      textAlign: 'center'
    }
  }, "Cat"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      width: 40,
      textAlign: 'center'
    }
  }, "Dur"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      width: 130
    }
  }, "Title"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      width: 50,
      textAlign: 'center'
    }
  }, "Qty"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      width: 55,
      textAlign: 'center'
    }
  }, "Total"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      width: 140
    }
  }, "Cut-off note"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      width: 90
    }
  }, "Expiry"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      width: 30
    }
  }))), /*#__PURE__*/React.createElement("tbody", null, spots.map(function (spot, si) {
    var c = null;
    for (var i = 0; i < creatives.length; i++) {
      if (creatives[i].keyNumber === spot.k) {
        c = creatives[i];
        break;
      }
    }
    var siCopy = si;
    return /*#__PURE__*/React.createElement("tr", {
      key: si,
      style: {
        borderBottom: '1px solid #e5e7eb',
        backgroundColor: si % 2 === 0 ? '#fff' : '#f9fafb'
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        padding: '4px 8px'
      }
    }, /*#__PURE__*/React.createElement("select", {
      value: spot.k,
      onChange: function (e) {
        onKey(siCopy, e.target.value);
      },
      style: {
        width: '100%',
        border: '1px solid #d1d5db',
        borderRadius: 4,
        padding: '3px 6px',
        fontSize: 11,
        backgroundColor: '#fff'
      }
    }, /*#__PURE__*/React.createElement("option", {
      value: ""
    }, "— Select creative —"), spot.k && !rdcCreatives.some(function (rc) {
      return rc.keyNumber === spot.k;
    }) && /*#__PURE__*/React.createElement("option", {
      value: spot.k
    }, "[Expired] ", spot.k, c ? ' — ' + stripDur(c.title) : ''), rdcCreatives.slice().sort(function (a, b) {
      var ai = CAT_ORDER.indexOf(a.cat),
        bi = CAT_ORDER.indexOf(b.cat);
      if (ai !== bi) return ai - bi;
      return a.keyNumber < b.keyNumber ? -1 : 1;
    }).map(function (rc) {
      return /*#__PURE__*/React.createElement("option", {
        key: rc.keyNumber,
        value: rc.keyNumber
      }, "[", rc.cat, "] ", rc.keyNumber, " — ", stripDur(rc.title));
    }))), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        textAlign: 'center',
        fontSize: 11
      }
    }, c ? /*#__PURE__*/React.createElement(CatBadge, {
      cat: c.cat
    }) : '—'), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        textAlign: 'center',
        fontSize: 11
      }
    }, c ? ':' + c.dur : '—'), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        padding: '4px 6px'
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "text",
      value: spot.t || '',
      onChange: function (e) {
        onField(siCopy, 't', e.target.value);
      },
      placeholder: c ? stripDur(c.title) : 'Title',
      style: {
        width: '100%',
        border: '1px solid #d1d5db',
        borderRadius: 4,
        padding: '3px 6px',
        fontSize: 11
      }
    })), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        padding: '4px 6px',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: 1,
      value: spot.q == null || spot.q === '' ? spot.k ? 1 : '' : spot.q,
      onChange: function (e) {
        onField(siCopy, 'q', e.target.value);
      },
      style: {
        width: 40,
        textAlign: 'center',
        border: '1px solid #d1d5db',
        borderRadius: 4,
        padding: '3px',
        fontSize: 11
      }
    })), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        textAlign: 'center',
        fontSize: 11,
        fontWeight: 600,
        color: '#374151'
      }
    }, c ? spotQty(spot) * (parseInt(c.dur) || 0) + 's' : '—'), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        padding: '4px 6px'
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "text",
      value: spot.i || '',
      onChange: function (e) {
        onField(siCopy, 'i', e.target.value);
      },
      placeholder: "e.g. Must run before midday",
      style: {
        width: '100%',
        border: '1px solid #d1d5db',
        borderRadius: 4,
        padding: '3px 6px',
        fontSize: 11
      }
    })), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        fontSize: 11,
        color: '#6b7280'
      }
    }, c && c.end ? fmt(c.end) : '—'), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function () {
        onRemove(siCopy);
      },
      style: {
        color: '#ef4444',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: 16,
        lineHeight: 1
      }
    }, "×")));
  }))), spots.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 14px',
      color: '#9ca3af',
      fontSize: 12
    }
  }, "No spots added yet."), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 14px',
      backgroundColor: '#f9fafb',
      borderTop: '1px solid #e5e7eb',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onAdd,
    style: {
      fontSize: 12,
      color: colr,
      background: 'none',
      border: '1px solid ' + colr,
      borderRadius: 5,
      padding: '4px 12px',
      cursor: 'pointer',
      fontWeight: 600
    }
  }, "+ Add Spot"), copySources && copySources.length > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: '#9ca3af'
    }
  }, "or copy from:"), /*#__PURE__*/React.createElement("select", {
    value: "",
    onChange: function (e) {
      if (e.target.value) {
        onCopyFrom(e.target.value);
        e.target.value = '';
      }
    },
    style: {
      border: '1px solid #d1d5db',
      borderRadius: 5,
      padding: '3px 6px',
      fontSize: 11,
      backgroundColor: '#fff',
      color: '#374151',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "— previous timeslot —"), copySources.map(function (s) {
    return /*#__PURE__*/React.createElement("option", {
      key: s.k,
      value: s.k
    }, s.label, " (", s.count, ")");
  })))));
}
function ContactEditor(props) {
  var net = props.net,
    cfg = props.cfg || {},
    onSave = props.onSave;
  var st = useState([]),
    rows = st[0],
    setRows = st[1];
  useEffect(function () {
    var r = [];
    (cfg.to || '').split(',').forEach(function (e) {
      e = e.trim();
      if (e) r.push({
        email: e,
        role: 'to'
      });
    });
    (cfg.cc || '').split(',').forEach(function (e) {
      e = e.trim();
      if (e) r.push({
        email: e,
        role: 'cc'
      });
    });
    setRows(r.length ? r : [{
      email: '',
      role: 'to'
    }]);
  }, [net]);
  function commit(next) {
    setRows(next);
    var to = next.filter(function (x) {
      return x.role === 'to' && x.email.trim();
    }).map(function (x) {
      return x.email.trim();
    }).join(',');
    var cc = next.filter(function (x) {
      return x.role === 'cc' && x.email.trim();
    }).map(function (x) {
      return x.email.trim();
    }).join(',');
    onSave(to, cc);
  }
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: '#374151',
      display: 'block',
      marginBottom: 6
    }
  }, "Recipients"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 6
    }
  }, rows.map(function (r, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        gap: 6,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("input", {
      value: r.email,
      placeholder: "name@network.com.au",
      onChange: function (e) {
        var v = e.target.value,
          next = rows.slice();
        next[i] = Object.assign({}, next[i], {
          email: v
        });
        commit(next);
      },
      style: {
        flex: 1,
        border: '1px solid #d1d5db',
        borderRadius: 5,
        padding: '6px 8px',
        fontSize: 12
      }
    }), /*#__PURE__*/React.createElement("select", {
      value: r.role,
      onChange: function (e) {
        var v = e.target.value,
          next = rows.slice();
        next[i] = Object.assign({}, next[i], {
          role: v
        });
        commit(next);
      },
      style: {
        border: '1px solid #d1d5db',
        borderRadius: 5,
        padding: '6px 6px',
        fontSize: 12,
        backgroundColor: r.role === 'to' ? '#eff6ff' : '#f9fafb'
      }
    }, /*#__PURE__*/React.createElement("option", {
      value: "to"
    }, "To"), /*#__PURE__*/React.createElement("option", {
      value: "cc"
    }, "CC")), /*#__PURE__*/React.createElement("button", {
      onClick: function () {
        var next = rows.filter(function (_, j) {
          return j !== i;
        });
        commit(next.length ? next : [{
          email: '',
          role: 'to'
        }]);
      },
      title: "Remove",
      style: {
        border: '1px solid #e5e7eb',
        background: '#fff',
        color: '#9ca3af',
        borderRadius: 5,
        padding: '5px 9px',
        fontSize: 12,
        cursor: 'pointer'
      }
    }, "\u2715"));
  })), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      commit(rows.concat([{
        email: '',
        role: 'to'
      }]));
    },
    style: {
      marginTop: 8,
      border: '1px dashed #93c5fd',
      background: '#fff',
      color: '#1d4ed8',
      borderRadius: 5,
      padding: '5px 12px',
      fontSize: 12,
      cursor: 'pointer',
      fontWeight: 600
    }
  }, "+ Add person"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: '#9ca3af',
      marginTop: 4
    }
  }, "First \"To\" person\u2019s name is used for the email greeting and rotation updates."));
}
function USSports(props) {
  var p = props, h = React.createElement;
  var wc = p.wc, setWc = p.setWc, fmt = p.fmt, creatives = p.creatives, isExpired = p.isExpired;
  var US_SHOWTYPES = p.US_SHOWTYPES, US_SPORT_ORDER = p.US_SPORT_ORDER, CAT_COL = p.CAT_COL, stripDur = p.stripDur;
  var DAYS = p.DAYS, DAY_L = p.DAY_L, getWeekDates = p.getWeekDates;
  var isUsOn = p.isUsOn, toggleUsOn = p.toggleUsOn, usActiveShowtypes = p.usActiveShowtypes;
  var daySplit = p.daySplit, setDaySplit = p.setDaySplit, daySections = p.daySections;
  var usPct = p.usPct, setUsPctWithPair = p.setUsPctWithPair, usPoolTotal = p.usPoolTotal;
  var usCopyBucket = p.usCopyBucket, usCopyDay = p.usCopyDay, usCopySection = p.usCopySection;
  var usCreativesFor = p.usCreativesFor, exportUsXLSX = p.exportUsXLSX;

  var stDay = React.useState('sun'); var day = stDay[0], setDay = stDay[1];
  var wd = getWeekDates(wc);
  var active = usActiveShowtypes();
  var espnCre = usCreativesFor();
  var secs = daySections(day);
  var split = daySplit(day);

  // ---- header row: week + export ----
  var header = h('div', { style: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14, flexWrap: 'wrap' } },
    h('span', { style: { fontSize: 13, fontWeight: 600 } }, 'Week commencing:'),
    h('input', { type: 'date', value: wc, onChange: function (e) { setWc(snapToSunday(e.target.value)); }, style: { border: '1px solid #d1d5db', borderRadius: 8, padding: '6px 10px', fontSize: 13 } }),
    h('span', { style: { fontSize: 11, color: '#9ca3af' } }, 'ESPN \u00b7 per day, per sports code. 15s and 30s each total 100% separately. The export is a one-page grid: days and sports codes with the same rotation share a column, so it only splits where the material changes. Every % is rounded to 5% steps (at least 5% per key, columns still add to 100%).'),
    active.length ? h('button', { onClick: exportUsXLSX, style: { marginLeft: 'auto', background: '#1d6f42', color: '#fff', border: 'none', borderRadius: 9, padding: '8px 16px', fontSize: 13, fontWeight: 800, cursor: 'pointer' } }, '\u2193 Export ESPN Excel') : null
  );

  // ---- show-type toggle strip ----
  var toggleStrip = h('div', { style: { background: '#fff', borderRadius: 12, padding: '12px 16px', marginBottom: 14, boxShadow: '0 1px 4px rgba(17,24,39,.07)' } },
    h('div', { style: { fontSize: 11, fontWeight: 800, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 10 } }, 'On-air this week \u2014 toggle the sports codes running'),
    h('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
      US_SHOWTYPES.map(function (s) {
        var on = isUsOn(s.k);
        return h('button', { key: s.k, onClick: function () { toggleUsOn(s.k); },
          style: { border: '2px solid ' + s.col, borderRadius: 20, padding: '6px 14px', fontSize: 12, fontWeight: 700, cursor: 'pointer', background: on ? s.col : '#fff', color: on ? '#fff' : s.col } },
          (on ? '\u25CF ' : '\u25CB ') + s.label);
      })));

  // ---- day tabs ----
  var dayTabs = h('div', { style: { display: 'flex', borderBottom: '2px solid #e5e7eb', marginBottom: 14, flexWrap: 'wrap' } },
    DAYS.map(function (d, i) {
      var sel = day === d;
      return h('button', { key: d, onClick: function () { setDay(d); },
        style: { padding: '6px 12px', border: 'none', background: 'none', cursor: 'pointer', fontSize: 12, fontWeight: sel ? 700 : 400, color: sel ? '#EE1A42' : '#374151', borderBottom: sel ? '2px solid #EE1A42' : '2px solid transparent', marginBottom: -2, lineHeight: 1.3 } },
        DAY_L[i], h('br'), h('span', { style: { fontSize: 10, fontWeight: 400, color: '#6b7280' } }, (fmt(wd[i] || '') || '').slice(0, 5)));
    }));

  // ---- split control for the current day ----
  var splitCtl = h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap', background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 8, padding: '8px 12px' } },
    h('label', { style: { fontSize: 12, color: '#374151', display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontWeight: 600 } },
      h('input', { type: 'checkbox', checked: split.splits > 1, onChange: function (e) { setDaySplit(day, e.target.checked ? { splits: 2, times: ['10:30'] } : null); } }),
      'Split ' + DAY_L[DAYS.indexOf(day)] + ' into time sections'),
    split.splits > 1 ? h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 6 } },
      h('span', { style: { fontSize: 12, color: '#6b7280' } }, 'Sections:'),
      h('select', { value: split.splits, onChange: function (e) {
          var n = parseInt(e.target.value); var times = (split.times || []).slice(0, n - 1);
          while (times.length < n - 1) times.push('');
          setDaySplit(day, { splits: n, times: times });
        }, style: { border: '1px solid #d1d5db', borderRadius: 6, padding: '4px 8px', fontSize: 12 } },
        [2, 3, 4].map(function (n) { return h('option', { key: n, value: n }, n); }))
    ) : null,
    split.splits > 1 ? (split.times || []).map(function (t, i) {
      return h('span', { key: i, style: { display: 'inline-flex', alignItems: 'center', gap: 4 } },
        h('span', { style: { fontSize: 11, color: '#9ca3af' } }, 'break ' + (i + 1) + ':'),
        h('input', { type: 'time', value: t, onChange: function (e) {
            var times = (split.times || []).slice(); times[i] = e.target.value;
            setDaySplit(day, { splits: split.splits, times: times });
          }, style: { border: '1px solid #d1d5db', borderRadius: 6, padding: '3px 6px', fontSize: 12 } }));
    }) : null,
    h('span', { style: { marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6 } },
      h('span', { style: { fontSize: 11, color: '#9ca3af' } }, 'Copy this day to:'),
      h('select', { value: '', onChange: function (e) { if (e.target.value) { usCopyDay(day, e.target.value); e.target.value = ''; } }, style: { border: '1px solid #d1d5db', borderRadius: 6, padding: '4px 6px', fontSize: 11 } },
        [h('option', { key: '', value: '' }, '\u2014 another day \u2014')].concat(DAYS.map(function (d2, i) { return d2 === day ? null : h('option', { key: d2, value: d2 }, DAY_L[i]); })))));

  // ---- the grid: for each section, each active show type, 15s + 30s pools ----
  var body = null;
  if (!active.length) {
    body = h('div', { style: { background: '#fff', borderRadius: 12, padding: '40px 20px', textAlign: 'center', color: '#6b7280', fontSize: 14, boxShadow: '0 1px 4px rgba(17,24,39,.07)' } },
      'No sports codes are on-air. Toggle some on above (e.g. NFL) to start allocating.');
  } else {
    body = h('div', null, secs.map(function (sec) {
      return h('div', { key: sec.id, style: { marginBottom: 18 } },
        secs.length > 1 ? h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 } },
          h('span', { style: { fontSize: 13, fontWeight: 800, color: '#111827', background: '#eef0f6', borderRadius: 6, padding: '4px 12px' } }, '\u23F1 ' + sec.label),
          secs.length > 1 ? h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 5 } },
            h('span', { style: { fontSize: 11, color: '#9ca3af' } }, 'copy this timeslot to:'),
            h('select', { value: '', onChange: function (e) { if (e.target.value) { usCopySection(day, sec.id, e.target.value); e.target.value = ''; } }, style: { border: '1px solid #d1d5db', borderRadius: 6, padding: '3px 6px', fontSize: 11 } },
              [h('option', { key: '', value: '' }, '\u2014 timeslot \u2014')].concat(secs.map(function (s2) { return s2.id === sec.id ? null : h('option', { key: s2.id, value: s2.id }, s2.label); })))) : null
        ) : null,
        active.map(function (st) {
          return h(USBucket, { key: st.k, st: st, day: day, sec: sec, secs: secs, active: active,
            espnCre: espnCre, usPct: usPct, setUsPctWithPair: setUsPctWithPair, usPoolTotal: usPoolTotal,
            usCopyBucket: usCopyBucket, CAT_COL: CAT_COL, stripDur: stripDur, US_SPORT_ORDER: US_SPORT_ORDER, DAY_L: DAY_L, DAYS: DAYS });
        }));
    }));
  }

  return h('div', null, header, toggleStrip, dayTabs, splitCtl, body);
}

function USBucket(props) {
  var h = React.createElement;
  var st = props.st, day = props.day, sec = props.sec, secs = props.secs, active = props.active;
  var espnCre = props.espnCre, usPct = props.usPct, setUsPctWithPair = props.setUsPctWithPair, usPoolTotal = props.usPoolTotal;
  var usCopyBucket = props.usCopyBucket, CAT_COL = props.CAT_COL, stripDur = props.stripDur, US_SPORT_ORDER = props.US_SPORT_ORDER, DAY_L = props.DAY_L, DAYS = props.DAYS;

  function poolBlock(dur, label) {
    var rows = espnCre.filter(function (c) { return String(c.dur) === dur; });
    if (!rows.length) return null;
    var total = usPoolTotal(day, sec.id, st.k, dur);
    var tc = total === 100 ? '#059669' : (total > 100 ? '#dc2626' : '#b45309');
    var bySport = {};
    rows.forEach(function (c) { (bySport[c.cat] = bySport[c.cat] || []).push(c); });
    var trs = [];
    US_SPORT_ORDER.forEach(function (sport) {
      var grp = (bySport[sport] || []).sort(function (a, b) { return a.keyNumber < b.keyNumber ? -1 : 1; });
      if (!grp.length) return;
      var col = CAT_COL[sport] || '#6b7280';
      trs.push(h('tr', { key: 'sp' + sport }, h('td', { colSpan: 3, style: { background: col + '15', color: col, fontWeight: 700, fontSize: 10, padding: '3px 8px', textTransform: 'uppercase', letterSpacing: '.03em' } }, sport)));
      grp.forEach(function (c) {
        trs.push(h('tr', { key: c.id, style: { borderTop: '1px solid #f4f5f7' } },
          h('td', { style: { padding: '4px 8px', fontFamily: 'ui-monospace,Menlo,monospace', fontWeight: 700, fontSize: 11 } }, c.keyNumber),
          h('td', { style: { padding: '4px 8px', fontSize: 12 } }, stripDur(c.title)),
          h('td', { style: { padding: '4px 8px', textAlign: 'center', width: 70 } },
            h('input', { value: usPct(day, sec.id, st.k, c.id), onChange: function (e) { setUsPctWithPair(day, sec.id, st.k, c.id, e.target.value); },
              placeholder: '%', style: { width: 52, border: '1px solid #d1d5db', borderRadius: 6, padding: '3px 6px', fontSize: 12, textAlign: 'center' } }))));
      });
    });
    return h('div', { style: { flex: '1 1 320px', minWidth: 300 } },
      h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 8px', background: '#fafafa', borderRadius: '6px 6px 0 0' } },
        h('span', { style: { fontSize: 11, fontWeight: 700, color: '#374151' } }, label),
        h('span', { style: { fontSize: 11, fontWeight: 800, color: tc } }, total + '% ' + (total === 100 ? '\u2713' : ''))),
      h('table', { style: { width: '100%', borderCollapse: 'collapse' } }, h('tbody', null, trs)));
  }

  var p15 = poolBlock('15', ':15 spots'), p30 = poolBlock('30', ':30 spots');
  // copy-from picker: sources = every other bucket in this day's sections + same showtype other days is too much; keep to current-day buckets
  var sources = [];
  secs.forEach(function (s2) {
    active.forEach(function (o) {
      if (s2.id === sec.id && o.k === st.k) return;
      sources.push({ day: day, sec: s2.id, st: o.k, label: (secs.length > 1 ? s2.label + ' \u00b7 ' : '') + o.label });
    });
  });

  return h('div', { style: { background: '#fff', borderRadius: 12, boxShadow: '0 1px 4px rgba(17,24,39,.07)', overflow: 'hidden', marginBottom: 12 } },
    h('div', { style: { padding: '8px 14px', background: st.col, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' } },
      h('span', { style: { fontWeight: 800, fontSize: 13 } }, st.label),
      h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 5 } },
        h('span', { style: { fontSize: 10, opacity: .85 } }, 'copy from:'),
        h('select', { value: '', onChange: function (e) { if (e.target.value) { var s = sources[parseInt(e.target.value)]; usCopyBucket(s.day, s.sec, s.st, day, sec.id, st.k); e.target.value = ''; } },
          style: { border: 'none', borderRadius: 6, padding: '3px 6px', fontSize: 11 } },
          [h('option', { key: '', value: '' }, '\u2014 another bucket \u2014')].concat(sources.map(function (s, i) { return h('option', { key: i, value: i }, s.label); }))))),
    h('div', { style: { display: 'flex', gap: 16, flexWrap: 'wrap', padding: 12 } }, p15, p30,
      (!p15 && !p30) ? h('div', { style: { color: '#9ca3af', fontSize: 12, padding: 8 } }, 'No ESPN creatives to allocate.') : null));
}
function PlatformTabHeader(props) {
  var tab = props.tab, planNet = props.planNet, setPlanNet = props.setPlanNet;
  var h = React.createElement;
  if (tab === 'foxfooty' || tab === 'tapt') return null;
  // radio: station sub-selector
  var stations = [['nine', 'Tapt Media'], ['sen', 'SEN Radio'], ['triplem', 'Triple M']];
  return h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, padding: '10px 14px', backgroundColor: '#f9fafb', borderRadius: 8, border: '1px solid #e5e7eb', flexWrap: 'wrap' } },
    h('span', { style: { fontSize: 13, fontWeight: 700, color: '#111827', marginRight: 4 } }, '📻 Radio'),
    stations.map(function (st) {
      var sel = planNet === st[0];
      return h('button', { key: st[0], onClick: function () { setPlanNet(st[0]); },
        style: { padding: '5px 14px', border: 'none', borderRadius: 20, cursor: 'pointer', fontSize: 12, fontWeight: sel ? 700 : 500, backgroundColor: sel ? '#111827' : '#fff', color: sel ? '#fff' : '#6b7280', boxShadow: sel ? 'none' : '0 0 0 1px #e5e7eb' } }, st[1]);
    }));
}

// ---- Large format (QMS) ----
// Reads the two spreadsheets QMS sends: the client schedule from sales (one row per panel, a column per
// week marked p = paid, B = bonus, plus a MOVE audience summary sheet) and the production specs export
// that comes with the campaign welcome email (one row per panel booking with pixel size, slot length and
// content restrictions). Both become one campaign: panels, the weeks each is live, and value/audience.
var LF_STATES = ['NSW', 'VIC', 'QLD', 'SA', 'WA', 'TAS', 'ACT', 'NT'];
function lfNorm(s) { return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9%]+/g, ''); }
function lfISOFromSerial(n) {
  var d = new Date(Date.UTC(1899, 11, 30) + Math.round(n) * 86400000);
  return d.toISOString().slice(0, 10);
}
function lfAddDays(iso, n) {
  var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10);
}
function lfMonday(iso) {
  var d = new Date(iso + 'T00:00:00Z'); var wd = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - wd); return d.toISOString().slice(0, 10);
}
function lfDateCell(v) {
  if (typeof v === 'number' && v > 40000 && v < 60000) return lfISOFromSerial(v);
  if (v instanceof Date && !isNaN(v)) return v.toISOString().slice(0, 10);
  if (typeof v === 'string') {
    var m = v.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/);
    if (m) { var y = m[3].length === 2 ? '20' + m[3] : m[3]; return y + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2); }
    if (/^\d{4}-\d{2}-\d{2}/.test(v)) return v.slice(0, 10);
  }
  return '';
}
function lfSize(txt, w, h) {
  w = parseInt(w, 10); h = parseInt(h, 10);
  if (!(w > 0 && h > 0)) {
    var m = String(txt == null ? '' : txt).match(/(\d{2,5})\D+?(\d{2,5})/);
    if (m) { w = parseInt(m[1], 10); h = parseInt(m[2], 10); }
  }
  return w > 0 && h > 0 ? { w: w, h: h, px: w + 'x' + h } : { w: 0, h: 0, px: '' };
}
function lfNum(v) {
  if (typeof v === 'number') return v;
  var n = parseFloat(String(v == null ? '' : v).replace(/[$,%\s]/g, ''));
  return isNaN(n) ? null : n;
}
function lfRows(XLSX, ws) { return XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: null, blankrows: true }); }
function lfFindCol(hdr, keys, exact) {
  for (var i = 0; i < hdr.length; i++) {
    var n = lfNorm(hdr[i]);
    if (!n) continue;
    for (var k = 0; k < keys.length; k++) {
      if (exact ? n === keys[k] : n.indexOf(keys[k]) === 0) return i;
    }
  }
  return -1;
}
function lfCleanName(file) {
  return String(file || 'QMS campaign').replace(/\.[a-z0-9]+$/i, '').replace(/^QMS[_ -]+/i, '').replace(/[_ ]+CLIENT$/i, '')
    .replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
}
function lfMark(v) {
  var s = String(v == null ? '' : v).trim();
  if (!s) return '';
  var n = s.toLowerCase();
  if (n === 'n/a' || n === 'na' || n === '-' || n === 'x/a') return 'na';
  if (n === 'b' || n.indexOf('bonus') === 0) return 'b';
  return 'p';
}

// Client schedule: header row holds "SITE NUMBER / NO. OF PANELS"; week columns are dated header cells.
function lfParseSchedule(XLSX, wb, file) {
  var sheetName = null, rows = null, hr = -1;
  wb.SheetNames.some(function (sn) {
    var rs = lfRows(XLSX, wb.Sheets[sn]);
    for (var r = 0; r < Math.min(rs.length, 40); r++) {
      if ((rs[r] || []).some(function (v) { return lfNorm(v).indexOf('sitenumber') === 0; })) { sheetName = sn; rows = rs; hr = r; return true; }
    }
    return false;
  });
  if (!rows) return null;
  var hdr = rows[hr] || [];
  var C = {
    lat: lfFindCol(hdr, ['latitude']), lng: lfFindCol(hdr, ['longitude']), qfmt: lfFindCol(hdr, ['qmsformat']),
    state: lfFindCol(hdr, ['state'], true), site: lfFindCol(hdr, ['sitenumber']), addr: lfFindCol(hdr, ['address']),
    suburb: lfFindCol(hdr, ['suburb']), pc: lfFindCol(hdr, ['postcode']), dir: lfFindCol(hdr, ['direction']),
    fmt: lfFindCol(hdr, ['format'], true), sizem: lfFindCol(hdr, ['size'], true), px: lfFindCol(hdr, ['digitalspecs']),
    sot: lfFindCol(hdr, ['shareoftime', 'sot']), dur: lfFindCol(hdr, ['adduration', 'slotlength']),
    illum: lfFindCol(hdr, ['illumination'], true), rate: lfFindCol(hdr, ['weeklymarketrate']),
    mval: lfFindCol(hdr, ['mediavalueincbonus', 'mediavalue']), mkt: lfFindCol(hdr, ['marketvalue']),
    bval: lfFindCol(hdr, ['bonusmediavalue']), bought: lfFindCol(hdr, ['mediaboughtrate', 'boughtrate', 'nettcost', 'netcost'])
  };
  if (C.site < 0) return null;
  var weekCols = [];
  hdr.forEach(function (v, i) { var iso = lfDateCell(v); if (iso && typeof v !== 'string') weekCols.push({ i: i, wk: lfMonday(iso) }); });
  var panels = {}, order = [], lastPanelRow = hr, value = { media: 0, market: 0, bonus: 0, bought: null };
  for (var r = hr + 1; r < rows.length; r++) {
    var row = rows[r] || [];
    var site = row[C.site];
    var hasFmt = (C.fmt >= 0 && row[C.fmt]) || (C.qfmt >= 0 && row[C.qfmt]) || (C.px >= 0 && row[C.px]);
    if (site == null || String(site).trim() === '' || !hasFmt) continue;
    lastPanelRow = r;
    var id = String(site).trim();
    var sz = lfSize(C.px >= 0 ? row[C.px] : '');
    var p = panels[id];
    if (!p) {
      p = panels[id] = {
        id: id, state: C.state >= 0 ? String(row[C.state] || '').trim().toUpperCase() : '',
        addr: C.addr >= 0 ? String(row[C.addr] || '').trim() : '', suburb: C.suburb >= 0 ? String(row[C.suburb] || '').trim() : '',
        pc: C.pc >= 0 && row[C.pc] != null ? String(row[C.pc]) : '', dir: C.dir >= 0 ? String(row[C.dir] || '').trim() : '',
        type: C.qfmt >= 0 ? String(row[C.qfmt] || '').trim() : (C.fmt >= 0 ? String(row[C.fmt] || '').trim() : ''),
        px: sz.px, w: sz.w, h: sz.h, size: C.sizem >= 0 ? String(row[C.sizem] || '').trim() : '',
        sot: C.sot >= 0 ? lfNum(row[C.sot]) : null, dur: C.dur >= 0 ? lfNum(row[C.dur]) : null,
        illum: C.illum >= 0 ? String(row[C.illum] || '').trim() : '', rate: C.rate >= 0 ? lfNum(row[C.rate]) : null,
        restrict: '', link: '', weeks: {}, na: []
      };
      order.push(id);
    }
    weekCols.forEach(function (wc) {
      var m = lfMark(row[wc.i]);
      if (m === 'na') { if (p.na.indexOf(wc.wk) < 0) p.na.push(wc.wk); }
      else if (m) p.weeks[wc.wk] = m;
    });
    if (C.mval >= 0) value.media += lfNum(row[C.mval]) || 0;
    if (C.mkt >= 0) value.market += lfNum(row[C.mkt]) || 0;
    if (C.bval >= 0) value.bonus += lfNum(row[C.bval]) || 0;
  }
  if (C.bought >= 0) {
    for (var r2 = hr + 1; r2 <= lastPanelRow; r2++) {
      var b = lfNum((rows[r2] || [])[C.bought]);
      if (b) { value.bought = b; break; }
    }
  }
  var camp = lfMakeCampaign(order.map(function (id) { return panels[id]; }), {
    name: lfCleanName(file), source: 'schedule', file: file, sheet: sheetName,
    value: (value.media || value.bought) ? value : null, move: lfParseMove(XLSX, wb)
  });
  return camp;
}

// MOVE audience summary sheet (label in one cell, value in the next).
function lfParseMove(XLSX, wb) {
  var sn = wb.SheetNames.find(function (n) { return /move/i.test(n); });
  if (!sn) return null;
  var rows = lfRows(XLSX, wb.Sheets[sn]), out = {}, markets = null;
  var keys = { 'campaignmarkets': 'markets', 'demographic': 'demo', 'totalpotentials': 'potential', 'campaignreach000s': 'reach',
    'campaignreach%': 'reachPct', 'campaignfrequency': 'freq', 'campaignimpressions': 'impressions', 'neuroimpactfactornif': 'nif' };
  rows.forEach(function (row, r) {
    row = row || [];
    for (var i = 0; i < row.length; i++) {
      var k = keys[lfNorm(row[i])];
      if (k) { for (var j = i + 1; j < row.length; j++) { if (row[j] != null && row[j] !== '') { out[k] = row[j]; break; } } break; }
    }
    var cityCols = [];
    row.forEach(function (v, i) { if (/^(sydney|melbourne|brisbane|adelaide|perth|hobart|canberra|darwin)$/i.test(String(v || '').trim())) cityCols.push(i); });
    if (cityCols.length >= 2 && !markets) {
      markets = {};
      cityCols.forEach(function (i) { markets[String(row[i]).trim()] = {}; });
      for (var r2 = r + 1; r2 < Math.min(rows.length, r + 8); r2++) {
        var lab = lfNorm((rows[r2] || []).find(function (v) { return typeof v === 'string'; }));
        var key = lab === 'potentials' ? 'potential' : lab === 'reach000s' ? 'reach' : lab === 'reach%' ? 'reachPct' : lab === 'averagefrequency' ? 'freq' : lab === 'impressions' ? 'impressions' : null;
        if (!key) continue;
        cityCols.forEach(function (i) { markets[String(row[i]).trim()][key] = lfNum((rows[r2] || [])[i]); });
      }
    }
  });
  if (!Object.keys(out).length && !markets) return null;
  ['potential', 'reach', 'reachPct', 'freq', 'impressions', 'nif'].forEach(function (k) { if (out[k] != null) out[k] = lfNum(out[k]); });
  if (markets) out.marketsBy = markets;
  return out;
}

// Production specs export (system file from QMS campaign delivery). One row per panel booking.
function lfParseSpecs(XLSX, wb, file) {
  var names = wb.SheetNames.filter(function (n) { return /spec/i.test(n); });
  if (!names.length) names = wb.SheetNames.slice();
  var panels = {}, order = [], meta = {};
  var found = false;
  names.forEach(function (sn) {
    var rows = lfRows(XLSX, wb.Sheets[sn]), hr = -1;
    for (var r = 0; r < Math.min(rows.length, 40); r++) {
      var row = rows[r] || [];
      var lab = lfNorm(row[0]);
      if (lab === 'campaignid' && row[1] != null) meta.qmsId = String(row[1]).replace(/^0+/, '');
      if (lab === 'campaignname' && row[1]) meta.name = String(row[1]).trim();
      if (row.some(function (v) { return lfNorm(v) === 'panelid'; })) { hr = r; break; }
    }
    if (hr < 0) return;
    found = true;
    var hdr = rows[hr];
    var C = {
      type: lfFindCol(hdr, ['paneltype']), id: lfFindCol(hdr, ['panelid'], true), addr: lfFindCol(hdr, ['address']),
      suburb: lfFindCol(hdr, ['suburb']), state: lfFindCol(hdr, ['state'], true), pc: lfFindCol(hdr, ['postcode']),
      start: lfFindCol(hdr, ['startdate']), end: lfFindCol(hdr, ['enddate']), pw: lfFindCol(hdr, ['pixelwidth']),
      ph: lfFindCol(hdr, ['pixelheight']), btype: lfFindCol(hdr, ['bookingtype']), dur: lfFindCol(hdr, ['slotlength']),
      sot: lfFindCol(hdr, ['sot%', 'sot', 'shareoftime']), dir: lfFindCol(hdr, ['paneldirection', 'direction']),
      link: lfFindCol(hdr, ['sitecardlink']), restrict: lfFindCol(hdr, ['contentrestrictions']),
      nonstd: lfFindCol(hdr, ['nonstandardspecs'])
    };
    for (var r3 = hr + 1; r3 < rows.length; r3++) {
      var row3 = rows[r3] || [];
      var id = row3[C.id];
      if (id == null || String(id).trim() === '') continue;
      id = String(id).trim();
      var sz = lfSize('', C.pw >= 0 ? row3[C.pw] : 0, C.ph >= 0 ? row3[C.ph] : 0);
      var p = panels[id];
      if (!p) {
        p = panels[id] = {
          id: id, state: C.state >= 0 ? String(row3[C.state] || '').trim().toUpperCase() : '',
          addr: C.addr >= 0 ? String(row3[C.addr] || '').trim() : '', suburb: C.suburb >= 0 ? String(row3[C.suburb] || '').trim() : '',
          pc: C.pc >= 0 && row3[C.pc] != null ? String(row3[C.pc]) : '', dir: C.dir >= 0 ? String(row3[C.dir] || '').trim() : '',
          type: C.type >= 0 ? String(row3[C.type] || '').trim() : '', px: sz.px, w: sz.w, h: sz.h, size: '',
          sot: C.sot >= 0 ? lfNum(row3[C.sot]) : null, dur: C.dur >= 0 ? lfNum(row3[C.dur]) : null, illum: '', rate: null,
          restrict: [C.restrict >= 0 ? row3[C.restrict] : '', C.nonstd >= 0 ? row3[C.nonstd] : ''].filter(Boolean).join('; '),
          link: C.link >= 0 ? String(row3[C.link] || '') : '', weeks: {}, na: []
        };
        order.push(id);
      }
      var s = lfDateCell(C.start >= 0 ? row3[C.start] : null), e = lfDateCell(C.end >= 0 ? row3[C.end] : null) || s;
      var mark = /bonus/i.test(String(C.btype >= 0 ? row3[C.btype] : '')) ? 'b' : 'p';
      if (s) for (var wk = lfMonday(s); wk <= e; wk = lfAddDays(wk, 7)) p.weeks[wk] = mark;
    }
  });
  if (!found) return null;
  return lfMakeCampaign(order.map(function (id) { return panels[id]; }), {
    name: meta.name || lfCleanName(file), qmsId: meta.qmsId || '', source: 'specs', file: file
  });
}

function lfMakeCampaign(panels, o) {
  var weeks = {};
  panels.forEach(function (p) { Object.keys(p.weeks).forEach(function (w) { weeks[w] = 1; }); });
  return {
    id: 'lf' + Date.now().toString(36), name: o.name, owner: 'QMS', qmsId: o.qmsId || '', status: o.source === 'specs' ? 'Booked' : 'Proposed',
    source: o.source, file: o.file || '', imported: new Date().toISOString().slice(0, 10), value: o.value || null, move: o.move || null,
    due: '', plan: {}, panels: panels, weeks: Object.keys(weeks).sort()
  };
}

function lfParseWorkbook(XLSX, wb, file) {
  var c = lfParseSpecs(XLSX, wb, file) || lfParseSchedule(XLSX, wb, file);
  if (!c || !c.panels.length) throw new Error('No QMS panels found. Expecting a QMS client schedule or production specs export.');
  return c;
}

// Re-import onto an existing campaign: panels and weeks come from the new file, panel details are merged
// (a specs export adds restrictions and slot lengths to a schedule's panels), and the creative plan,
// artwork due date, campaign number and value/audience figures are kept unless the new file has them.
function lfMergeCampaign(old, nw) {
  var oldBy = {};
  old.panels.forEach(function (p) { oldBy[p.id] = p; });
  var newIds = {};
  var panels = nw.panels.map(function (p) {
    newIds[p.id] = 1;
    var o = oldBy[p.id];
    if (!o) return p;
    var m = Object.assign({}, o);
    Object.keys(p).forEach(function (k) {
      var v = p[k];
      if (k === 'weeks' || k === 'na') m[k] = v;
      else if (v !== '' && v != null) m[k] = v;
    });
    return m;
  });
  var moved = 0;
  nw.panels.forEach(function (p) {
    var o = oldBy[p.id];
    if (o && JSON.stringify(Object.keys(o.weeks).sort()) !== JSON.stringify(Object.keys(p.weeks).sort())) moved++;
  });
  var diff = {
    added: nw.panels.filter(function (p) { return !oldBy[p.id]; }).map(function (p) { return p.id; }),
    removed: old.panels.filter(function (p) { return !newIds[p.id]; }).map(function (p) { return p.id; }),
    moved: moved
  };
  var merged = Object.assign({}, old, {
    panels: panels, weeks: nw.weeks, file: nw.file, imported: nw.imported,
    qmsId: nw.qmsId || old.qmsId, value: nw.value || old.value, move: nw.move || old.move,
    status: nw.source === 'specs' ? 'Booked' : old.status, source: nw.source
  });
  return { camp: merged, diff: diff };
}

function lfPanelsSorted(camp) {
  var stOrder = function (s) { var i = LF_STATES.indexOf(s); return i < 0 ? 99 : i; };
  var firstWk = function (p) { return Object.keys(p.weeks).sort()[0] || '9999'; };
  return camp.panels.slice().sort(function (a, b) {
    return stOrder(a.state) - stOrder(b.state) || (firstWk(a) < firstWk(b) ? -1 : firstWk(a) > firstWk(b) ? 1 : 0) || (a.id < b.id ? -1 : 1);
  });
}
// Creative for a week and panel: a panel entry (camp.pplan) overrides the state entry, which overrides all states.
// Only the creative is planned. The file is always that creative in the panel's own pixel size.
function lfConcept(camp, wk, state, pid) {
  var pp = pid && camp.pplan && camp.pplan[pid];
  if (pp && pp[wk]) return String(pp[wk]).trim();
  var w = (camp.plan || {})[wk] || {};
  return String(w[state] || w.ALL || '').trim();
}
function lfFileName(camp, concept, px) {
  var id = String(camp.qmsId || '').replace(/^0+/, '') || 'CAMPAIGNNO';
  var c = String(concept || '').trim().replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  return [id, 'PointsBet', c || 'TBC', px].join('_');
}
// Artwork needed: one file per creative per pixel size, with the panels, states and weeks it covers.
// Due a week before the first Monday it goes live (QMS asks for artwork and MI by then), or the date
// typed against the campaign for the creative that opens it.
function lfArtwork(camp) {
  var by = {}, unassigned = { bookings: 0, weeks: {} };
  camp.panels.forEach(function (p) {
    Object.keys(p.weeks).forEach(function (wk) {
      var c = lfConcept(camp, wk, p.state, p.id);
      if (!c) { unassigned.bookings++; unassigned.weeks[wk] = 1; return; }
      var k = c + '|' + p.px;
      var a = by[k] || (by[k] = { concept: c, px: p.px, w: p.w, h: p.h, panels: {}, states: {}, weeks: {} });
      a.panels[p.id] = 1; a.states[p.state] = 1; a.weeks[wk] = 1;
    });
  });
  // A creative's artwork is all due together, a week before its first live week anywhere.
  var conceptFirst = {};
  Object.keys(by).forEach(function (k) {
    var a = by[k], f = Object.keys(a.weeks).sort()[0];
    if (!conceptFirst[a.concept] || f < conceptFirst[a.concept]) conceptFirst[a.concept] = f;
  });
  var list = Object.keys(by).map(function (k) {
    var a = by[k], wks = Object.keys(a.weeks).sort();
    var first = wks[0], cf = conceptFirst[a.concept];
    var due = camp.due && cf === camp.weeks[0] ? camp.due : lfAddDays(cf, -7);
    return {
      concept: a.concept, px: a.px, w: a.w, h: a.h, file: lfFileName(camp, a.concept, a.px),
      panels: Object.keys(a.panels), states: LF_STATES.filter(function (s) { return a.states[s]; }).concat(Object.keys(a.states).filter(function (s) { return LF_STATES.indexOf(s) < 0; })),
      weeks: wks, first: first, due: due
    };
  });
  list.forEach(function (a) { a.conceptFirst = conceptFirst[a.concept]; });
  list.sort(function (x, y) {
    return x.conceptFirst < y.conceptFirst ? -1 : x.conceptFirst > y.conceptFirst ? 1 : x.concept < y.concept ? -1 : x.concept > y.concept ? 1
      : (y.panels.length - x.panels.length) || (x.w * x.h > y.w * y.h ? -1 : 1);
  });
  return { list: list, unassigned: unassigned };
}
// QMS Material Instructions rows: one per panel per run of back-to-back weeks with the same creative.
function lfMIRows(camp) {
  var out = [];
  lfPanelsSorted(camp).forEach(function (p) {
    var wks = Object.keys(p.weeks).sort(), run = null;
    wks.forEach(function (wk) {
      var c = lfConcept(camp, wk, p.state, p.id), bt = p.weeks[wk] === 'b' ? 'Bonus' : 'Standard';
      if (run && run.concept === c && run.booking === bt && lfAddDays(run.lastWk, 7) === wk) { run.lastWk = wk; return; }
      run = { panel: p, concept: c, booking: bt, firstWk: wk, lastWk: wk };
      out.push(run);
    });
  });
  return out.map(function (r) {
    var p = r.panel;
    return {
      type: p.type || 'Billboard', id: p.id, addr: p.addr, suburb: p.suburb, state: p.state, pc: p.pc,
      start: r.firstWk, end: lfAddDays(r.lastWk, 6), sot: p.sot, w: p.w, h: p.h, booking: r.booking,
      share: r.concept ? 1 : null, file: r.concept ? lfFileName(camp, r.concept, p.px) : 'TBC', concept: r.concept
    };
  });
}

function lfFmt(iso, withYear) {
  if (!iso) return '';
  var p = iso.split('-');
  return p[2] + '/' + p[1] + (withYear ? '/' + p[0].slice(2) : '');
}
function lfMoney(n) {
  if (n == null || isNaN(n)) return '';
  if (n >= 1e6) return '$' + (n / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'M';
  if (n >= 1e3) return '$' + Math.round(n / 1e3) + 'k';
  return '$' + Math.round(n);
}
function lfStatesOf(camp) {
  var s = {};
  camp.panels.forEach(function (p) { s[p.state] = 1; });
  return LF_STATES.filter(function (x) { return s[x]; }).concat(Object.keys(s).filter(function (x) { return LF_STATES.indexOf(x) < 0; }));
}
var LF_TINTS = [['#F6DDE3', '#8E1F3A'], ['#DCE6F2', '#1F3F6B'], ['#DDEEE3', '#1E5C3A'], ['#F6EAD2', '#7A4E06'], ['#E7E0F0', '#4B3277'], ['#D9EEEE', '#155B5E'], ['#F3E1EA', '#7C2453'], ['#E6E3DF', '#2F2C29']];
function lfConceptList(camp) {
  var seen = {}, out = [];
  function add(v) { var c = String(v || '').trim(); if (c && !seen[c]) { seen[c] = 1; out.push(c); } }
  (camp.concepts || []).forEach(add);
  camp.weeks.forEach(function (wk) {
    var w = (camp.plan || {})[wk] || {};
    ['ALL'].concat(LF_STATES).forEach(function (k) { add(w[k]); });
    Object.keys(w).forEach(function (k) { add(w[k]); });
  });
  Object.keys(camp.pplan || {}).sort().forEach(function (pid) {
    var m = camp.pplan[pid] || {};
    Object.keys(m).sort().forEach(function (wk) { add(m[wk]); });
  });
  return out;
}

// One workbook for QMS: the artwork list, their Material Instructions layout filled in, and the schedule.
function lfExport(camp, XLSX, zap) {
  try {
    var hasStyles = XLSX !== XLSX_NPM;
    var INK = '1F2937', MID = '4B5563', PAPER = 'F3F4F6', LINE = 'D1D5DB';
    var thin = { style: 'thin', color: { rgb: LINE } }, box = { top: thin, bottom: thin, left: thin, right: thin };
    var font = function (bold, color) { return { name: 'Calibri', sz: 11, bold: !!bold, color: { rgb: color || INK } }; };
    var bg = function (rgb) { return { patternType: 'solid', fgColor: { rgb: rgb } }; };
    var serial = function (iso) { var p = iso.split('-'); return (Date.UTC(+p[0], +p[1] - 1, +p[2]) - Date.UTC(1899, 11, 30)) / 86400000; };
    function sheet(rows, widths, merges) {
      var ws = XLSX.utils.aoa_to_sheet(rows.map(function (r) { return r.map(function (c) { return c && typeof c === 'object' ? (c.v == null ? '' : c.v) : (c == null ? '' : c); }); }));
      rows.forEach(function (r, ri) {
        r.forEach(function (c, ci) {
          var a = XLSX.utils.encode_cell({ r: ri, c: ci });
          if (!ws[a]) ws[a] = { t: 's', v: '' };
          var o = c && typeof c === 'object' ? c : {};
          if (o.date) { ws[a] = { t: 'n', v: serial(o.date), z: 'dd/mm/yyyy' }; }
          if (o.z) ws[a].z = o.z;
          if (hasStyles) ws[a].s = { font: font(o.b, o.color), fill: o.fill ? bg(o.fill) : undefined, border: o.box ? box : undefined, alignment: { vertical: 'center', horizontal: o.align, wrapText: !!o.wrap } };
        });
      });
      ws['!cols'] = widths.map(function (w) { return { wch: w }; });
      if (merges) ws['!merges'] = merges;
      return ws;
    }
    var H = function (t) { return { v: t, b: true, fill: PAPER, box: true }; };
    var C = function (v, o) { return Object.assign({ v: v, box: true }, o || {}); };
    var art = lfArtwork(camp), wb = XLSX.utils.book_new();
    var title = function (t) { return [{ v: t, b: true }]; };

    // Artwork list
    var ar = [title('QMS Large Format ' + String.fromCharCode(8212) + ' Artwork List'), [camp.name + (camp.qmsId ? ' (#' + camp.qmsId + ')' : '')], [],
      [H('Creative'), H('Size (px)'), H('File name'), H('Panels'), H('States'), H('First live'), H('Artwork due')]];
    art.list.forEach(function (a) {
      ar.push([C(a.concept, { b: true }), C(a.px), C(a.file), C(a.panels.length, { align: 'center' }), C(a.states.join(', ')), C('', { date: a.first, box: true }), C('', { date: a.due, box: true })]);
    });
    if (art.unassigned.bookings) ar.push([], [{ v: art.unassigned.bookings + ' panel bookings have no creative yet (' + Object.keys(art.unassigned.weeks).sort().map(function (w) { return 'wc ' + lfFmt(w); }).join(', ') + ')', color: 'C00000', b: true }]);
    XLSX.utils.book_append_sheet(wb, sheet(ar, [26, 12, 52, 9, 22, 13, 13]), 'Artwork List');

    // Material Instructions in QMS's own column order
    var mi = lfMIRows(camp), first = camp.weeks[0], last = lfAddDays(camp.weeks[camp.weeks.length - 1], 6);
    var mr = [title('QMS MEDIA - DIGITAL MATERIAL INSTRUCTIONS'), ['Campaign ID', camp.qmsId || ''], ['Campaign Name', camp.name], ['Client', 'PointsBet'], ['Brand', 'PointsBet'],
      ['Start Date', { date: first }], ['End Date', { date: last }],
      ['Panel Type', 'Panel ID', 'Address', 'Suburb', 'State', 'Postcode', 'Start Date', 'End Date', 'SoT %', 'Pixel Width', 'Pixel Height', 'Booking Type', 'Consecutive Location', 'Code', 'Start Time', 'End Time', 'Share %', 'Key Number/File Name'].map(H)];
    mi.forEach(function (r) {
      mr.push([C(r.type), C(r.id, { b: true }), C(r.addr), C(r.suburb), C(r.state), C(r.pc), C('', { date: r.start, box: true }), C('', { date: r.end, box: true }),
        C(r.sot == null ? '' : r.sot, { z: '0%' }), C(r.w || ''), C(r.h || ''), C(r.booking), C(''), C(''), C(''), C(''), C(r.share == null ? '' : r.share, { z: '0%' }),
        C(r.file, r.concept ? {} : { color: 'C00000', b: true })]);
    });
    XLSX.utils.book_append_sheet(wb, sheet(mr, [20, 12, 34, 18, 7, 9, 12, 12, 7, 11, 11, 13, 10, 7, 10, 9, 8, 48]), 'Material Instructions');

    // Schedule: panels down the side, weeks across, creative in each live week
    var sr = [title('Schedule ' + String.fromCharCode(8212) + ' ' + camp.name), [],
      [H('State'), H('Panel'), H('Location'), H('Size (px)'), H('Slot (s)')].concat(camp.weeks.map(function (w) { return H('wc ' + lfFmt(w, true)); }))];
    var concepts = lfConceptList(camp);
    lfStatesOf(camp).forEach(function (st) {
      lfPanelsSorted(camp).filter(function (p) { return p.state === st; }).forEach(function (p) {
        sr.push([C(st), C(p.id, { b: true }), C([p.addr, p.suburb].filter(Boolean).join(', ')), C(p.px), C(p.dur == null ? '' : p.dur, { align: 'center' })].concat(camp.weeks.map(function (w) {
          var m = p.weeks[w];
          if (!m) return C('');
          var c = lfConcept(camp, w, p.state, p.id), ix = concepts.indexOf(c);
          var t = ix >= 0 ? LF_TINTS[ix % LF_TINTS.length] : ['#FFFFFF', '#C00000'];
          return C((c || 'TBC') + (m === 'b' ? ' (B)' : ''), { fill: t[0].slice(1).toUpperCase(), color: t[1].slice(1).toUpperCase(), b: true, align: 'center' });
        })));
      });
    });
    XLSX.utils.book_append_sheet(wb, sheet(sr, [7, 12, 40, 11, 8].concat(camp.weeks.map(function () { return 18; }))), 'Schedule');

    var name = 'QMS MI ' + String(camp.name).replace(/^pointsbet\s*[-:]?\s*/i, '').replace(/[\\\/:*?"<>|]+/g, '-') + '.xlsx';
    var out = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    var url = URL.createObjectURL(new Blob([out], { type: 'application/octet-stream' }));
    var a = document.createElement('a'); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 150);
    var warn = [];
    if (!camp.qmsId) warn.push('no QMS campaign number, file names use CAMPAIGNNO');
    if (art.unassigned.bookings) warn.push(art.unassigned.bookings + ' bookings have no creative');
    zap(warn.length ? '✓ QMS MI exported · ⚠ ' + warn.join(' · ') : '✓ QMS MI exported (' + art.list.length + ' artwork files, ' + mi.length + ' MI rows)');
  } catch (e) { zap('⚠ Export failed: ' + (e && e.message ? e.message : e)); }
}

function LargeFormat(props) {
  var h = React.createElement;
  var camps = props.camps || [], setCamps = props.setCamps, zap = props.zap, getXLSX = props.getXLSX;
  var stSel = React.useState(camps[0] ? camps[0].id : null), sel = stSel[0], setSel = stSel[1];
  var stView = React.useState('plan'), view = stView[0], setView = stView[1];
  var fileRef = React.useRef(null), modeRef = React.useRef('new');
  // Drag and drop: drag is the chip being dragged, arm the chip picked by click (then click cells to place it).
  // { c: creative name } or { c: '' } for Clear.
  var stDrag = React.useState(null), drag = stDrag[0], setDrag = stDrag[1];
  var dragRef = React.useRef(null); // set at once on dragstart; the state copy only drives the highlight
  var stArm = React.useState(null), arm = stArm[0], setArm = stArm[1];
  var stOver = React.useState(''), over = stOver[0], setOver = stOver[1];
  var stNewC = React.useState(''), newC = stNewC[0], setNewC = stNewC[1];
  React.useEffect(function () {
    if (!arm) return undefined;
    function onKey(e) { if (e.key === 'Escape') { setArm(null); setOver(''); } }
    window.addEventListener('keydown', onKey);
    return function () { window.removeEventListener('keydown', onKey); };
  }, [arm]);
  var camp = camps.find(function (c) { return c.id === sel; }) || camps[0] || null;
  var card = { background: '#fff', borderRadius: 12, padding: '14px 16px', marginBottom: 14, boxShadow: '0 1px 4px rgba(17,24,39,.07)' };
  var lab = { fontSize: 11, fontWeight: 800, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '.05em' };
  var inp = { border: '1px solid #d1d5db', borderRadius: 6, padding: '4px 8px', fontSize: 12 };
  var btn = function (bgc, col) { return { background: bgc, color: col || '#fff', border: bgc === '#fff' ? '1px solid #d1d5db' : 'none', borderRadius: 9, padding: '7px 14px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }; };
  var th = { padding: '6px 8px', fontSize: 11, fontWeight: 800, color: '#374151', background: '#f3f4f6', borderBottom: '1px solid #e5e7eb', textAlign: 'left', whiteSpace: 'nowrap' };
  var td = { padding: '5px 8px', fontSize: 12, borderBottom: '1px solid #f1f5f9', verticalAlign: 'middle' };

  function update(id, fn) {
    setCamps(function (prev) { return prev.map(function (c) { return c.id === id ? fn(Object.assign({}, c)) : c; }); });
  }
  function pick(mode) { modeRef.current = mode; if (fileRef.current) { fileRef.current.value = ''; fileRef.current.click(); } }
  function onFile(e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      try {
        var XLSX = getXLSX();
        var wb = XLSX.read(new Uint8Array(ev.target.result), { type: 'array' });
        var nw = lfParseWorkbook(XLSX, wb, f.name);
        var target = modeRef.current === 'update' && camp ? camp : camps.find(function (c) { return (nw.qmsId && c.qmsId === nw.qmsId) || c.name === nw.name; });
        if (target) {
          var res = lfMergeCampaign(target, nw);
          res.camp.lastDiff = res.diff;
          setCamps(function (prev) { return prev.map(function (c) { return c.id === target.id ? res.camp : c; }); });
          setSel(target.id);
          zap('✓ ' + target.name + ' updated · ' + res.diff.added.length + ' panels added, ' + res.diff.removed.length + ' removed, ' + res.diff.moved + ' changed weeks');
        } else {
          setCamps(function (prev) { return prev.concat([nw]); });
          setSel(nw.id);
          zap('✓ Imported ' + nw.name + ' · ' + nw.panels.length + ' panels over ' + nw.weeks.length + ' weeks');
        }
      } catch (err) { zap('⚠ ' + (err && err.message ? err.message : 'Could not read that file')); }
    };
    reader.readAsArrayBuffer(f);
  }
  var hidden = h('input', { ref: fileRef, type: 'file', accept: '.xlsx,.xls', onChange: onFile, style: { display: 'none' } });

  var header = h('div', { style: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14, flexWrap: 'wrap' } },
    h('span', { style: { fontSize: 11, color: '#9ca3af', maxWidth: 560 } }, 'Import a QMS client schedule or the production specs export from the campaign welcome email. Re-import a newer version onto the same campaign to update panels and weeks without losing the creative plan.'),
    h('button', { onClick: function () { pick('new'); }, style: Object.assign(btn('linear-gradient(90deg,#EE1A42,#c8123a)'), { marginLeft: 'auto' }) }, '+ Import QMS file'), hidden);

  if (!camps.length) {
    return h('div', null, header, h('div', { style: Object.assign({}, card, { padding: '36px 24px', textAlign: 'center', color: '#4b5563', fontSize: 13, lineHeight: 1.6 }) },
      h('div', { style: { fontSize: 14, fontWeight: 800, color: '#111827', marginBottom: 6 } }, 'No large format campaigns yet'),
      'Use ', h('b', null, '+ Import QMS file'), ' with either file QMS sends: the client schedule from sales (weeks marked p and B, with the MOVE summary), or the production specs export (pixel sizes, slot lengths, content restrictions).'));
  }

  var pills = h('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 } }, camps.map(function (c) {
    var on = camp && c.id === camp.id;
    return h('button', { key: c.id, onClick: function () { setSel(c.id); }, style: { border: '2px solid ' + (on ? '#EE1A42' : '#e5e7eb'), background: on ? '#fff1f3' : '#fff', borderRadius: 10, padding: '6px 12px', cursor: 'pointer', textAlign: 'left' } },
      h('div', { style: { fontSize: 12, fontWeight: 800, color: '#111827' } }, c.name),
      h('div', { style: { fontSize: 10, color: '#6b7280' } }, (c.weeks.length ? lfFmt(c.weeks[0], true) + ' – ' + lfFmt(lfAddDays(c.weeks[c.weeks.length - 1], 6), true) : 'no weeks') + ' · ' + c.panels.length + ' panels · ' + c.status));
  }));

  var states = lfStatesOf(camp), art = lfArtwork(camp), concepts = lfConceptList(camp);
  var paid = 0, bonus = 0;
  camp.panels.forEach(function (p) { Object.keys(p.weeks).forEach(function (w) { if (p.weeks[w] === 'b') bonus++; else paid++; }); });
  var sizes = {};
  camp.panels.forEach(function (p) { sizes[p.px] = (sizes[p.px] || 0) + 1; });
  var nSizes = Object.keys(sizes).length;
  var oneOff = Object.keys(sizes).filter(function (k) { return sizes[k] === 1; }).length;
  var defDue = camp.weeks.length ? lfAddDays(camp.weeks[0], -7) : '';

  function stat(label, value, sub) {
    return h('div', { style: { minWidth: 110 } }, h('div', { style: lab }, label), h('div', { style: { fontSize: 15, fontWeight: 800, color: '#111827', marginTop: 2 } }, value), sub ? h('div', { style: { fontSize: 11, color: '#6b7280' } }, sub) : null);
  }
  var mv = camp.move;
  var summary = h('div', { style: card },
    h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 } },
      h('input', { value: camp.name, onChange: function (e) { var v = e.target.value; update(camp.id, function (c) { c.name = v; return c; }); }, style: Object.assign({}, inp, { fontSize: 14, fontWeight: 800, minWidth: 320 }) }),
      h('span', { style: { fontSize: 12, color: '#6b7280' } }, 'QMS campaign #'),
      h('input', { value: camp.qmsId || '', placeholder: 'e.g. 38271', onChange: function (e) { var v = e.target.value.replace(/[^0-9]/g, ''); update(camp.id, function (c) { c.qmsId = v; return c; }); }, style: Object.assign({}, inp, { width: 90 }) }),
      h('select', { value: camp.status, onChange: function (e) { var v = e.target.value; update(camp.id, function (c) { c.status = v; return c; }); }, style: inp }, ['Proposed', 'Booked', 'Live', 'Complete'].map(function (s) { return h('option', { key: s, value: s }, s); })),
      h('span', { style: { marginLeft: 'auto', display: 'inline-flex', gap: 8 } },
        h('button', { onClick: function () { pick('update'); }, style: btn('#fff', '#374151'), title: 'Load a newer schedule or the production specs export onto this campaign' }, '↻ Re-import file'),
        h('button', { onClick: function () { lfExport(camp, getXLSX(), zap); }, style: btn('#1d6f42') }, '↓ Export QMS MI'),
        h('button', { onClick: function () { if (window.confirm('Delete ' + camp.name + ' from the planner?')) { setCamps(function (prev) { return prev.filter(function (c) { return c.id !== camp.id; }); }); setSel(null); } }, style: btn('#fff', '#9ca3af') }, 'Delete'))),
    h('div', { style: { display: 'flex', gap: 22, flexWrap: 'wrap', alignItems: 'flex-start' } },
      stat('Flight', camp.weeks.length ? lfFmt(camp.weeks[0], true) + ' – ' + lfFmt(lfAddDays(camp.weeks[camp.weeks.length - 1], 6), true) : '–', camp.weeks.length + ' weeks'),
      stat('Panel weeks', paid + bonus, paid + ' paid · ' + bonus + ' bonus'),
      stat('States', states.join(' · ')),
      stat('Artwork sizes', nSizes, oneOff + ' used on one panel only'),
      camp.value ? stat('Media value', lfMoney(camp.value.media), camp.value.bought ? 'bought ' + lfMoney(camp.value.bought) + (camp.value.bonus ? ' · bonus ' + lfMoney(camp.value.bonus) : '') : null) : null,
      mv && mv.reachPct != null ? stat('MOVE reach', Math.round(mv.reachPct * 1000) / 10 + '%', (mv.freq ? 'freq ' + mv.freq.toFixed(1) + ' · ' : '') + (mv.impressions ? (mv.impressions / 1e6).toFixed(1) + 'M impressions' : '') + (mv.demo ? ' · ' + mv.demo : '')) : null,
      h('div', null, h('div', { style: lab }, 'Artwork & MI due'),
        h('input', { type: 'date', value: camp.due || '', onChange: function (e) { var v = e.target.value; update(camp.id, function (c) { c.due = v; return c; }); }, style: Object.assign({}, inp, { marginTop: 3 }) }),
        !camp.due && defDue ? h('div', { style: { fontSize: 11, color: '#6b7280' } }, 'assumed Mon ' + lfFmt(defDue, true) + ', from QMS’s welcome email') : null)));

  // flags
  var flags = [];
  var libTitles = {};
  (props.creatives || []).forEach(function (c) { if (c.nets && c.nets.qms) libTitles[String(c.title || '').trim()] = 1; });
  var notInLib = lfConceptList(camp).filter(function (c) { return !libTitles[c]; });
  if (notInLib.length) flags.push((notInLib.length === 1 ? notInLib[0] + ' isn’t' : notInLib.join(', ') + ' aren’t') + ' in the Creative Library with QMS ticked. Add ' + (notInLib.length === 1 ? 'it' : 'them') + ' there (Library, Outdoor) so the plan uses the Library name.');
  if (!camp.qmsId) flags.push('No QMS campaign number yet, so file names use CAMPAIGNNO. It’s in the welcome email subject (e.g. #38271), or re-import the production specs export.');
  var noPx = camp.panels.filter(function (p) { return !p.px; });
  if (noPx.length) flags.push(noPx.length + (noPx.length === 1 ? ' panel has' : ' panels have') + ' no pixel size, so artwork can’t be matched to ' + (noPx.length === 1 ? 'it' : 'them') + ': ' + noPx.slice(0, 8).map(function (p) { return p.id; }).join(', ') + (noPx.length > 8 ? '…' : '') + '. Re-import the production specs export.');
  if (art.unassigned.bookings) flags.push(art.unassigned.bookings + ' panel bookings have no creative (' + Object.keys(art.unassigned.weeks).sort().map(function (w) { return 'wc ' + lfFmt(w); }).join(', ') + ').');
  var restricted = camp.panels.filter(function (p) { return p.restrict; });
  if (restricted.length) flags.push('Content restrictions: ' + restricted.map(function (p) { return p.id + ' (' + p.restrict + ')'; }).join('; '));
  var oneAdv = camp.panels.filter(function (p) { return /one advertiser|only/i.test(p.illum || ''); });
  if (oneAdv.length) flags.push('Restricted times: ' + oneAdv.map(function (p) { return p.id + ' ' + p.suburb + ' (' + p.illum + ')'; }).join('; '));
  if (camp.status === 'Proposed') flags.push('This is a proposal schedule. QMS holds nothing until a contract is issued, and pricing has a two-week sunset.');
  if (camp.lastDiff && (camp.lastDiff.added.length || camp.lastDiff.removed.length || camp.lastDiff.moved)) {
    var d = camp.lastDiff;
    flags.push('Last re-import: ' + (d.added.length ? d.added.length + ' added (' + d.added.slice(0, 6).join(', ') + (d.added.length > 6 ? '…' : '') + ') ' : '') + (d.removed.length ? d.removed.length + ' removed (' + d.removed.slice(0, 6).join(', ') + (d.removed.length > 6 ? '…' : '') + ') ' : '') + (d.moved ? d.moved + ' panels changed weeks' : ''));
  }
  var flagBox = flags.length ? h('div', { style: Object.assign({}, card, { background: '#fffbeb', border: '1px solid #fde68a', boxShadow: 'none' }) },
    h('div', { style: Object.assign({}, lab, { color: '#92400e', marginBottom: 6 }) }, 'Check'),
    flags.map(function (f, i) { return h('div', { key: i, style: { fontSize: 12, color: '#78350f', marginBottom: 4, lineHeight: 1.45 } }, '• ' + f); })) : null;

  var tabs = h('div', { style: { display: 'flex', borderBottom: '2px solid #e5e7eb', marginBottom: 14 } }, [['plan', 'Creative plan & artwork'], ['schedule', 'Schedule']].map(function (t) {
    var on = view === t[0];
    return h('button', { key: t[0], onClick: function () { setView(t[0]); }, style: { padding: '7px 14px', border: 'none', background: 'none', cursor: 'pointer', fontSize: 13, fontWeight: on ? 800 : 500, color: on ? '#EE1A42' : '#374151', borderBottom: on ? '2px solid #EE1A42' : '2px solid transparent', marginBottom: -2 } }, t[1]);
  }));

  // per week x state live counts
  function liveCount(wk, st) {
    var p = 0, b = 0;
    camp.panels.forEach(function (x) { if ((!st || x.state === st) && x.weeks[wk]) { if (x.weeks[wk] === 'b') b++; else p++; } });
    return { p: p, b: b };
  }
  function setPlan(wk, key, v) {
    update(camp.id, function (c) {
      var plan = Object.assign({}, c.plan || {}); var w = Object.assign({}, plan[wk] || {});
      if (v) w[key] = v; else delete w[key];
      plan[wk] = w; c.plan = plan; return c;
    });
  }
  function fillAll(v) {
    update(camp.id, function (c) {
      var plan = Object.assign({}, c.plan || {});
      c.weeks.forEach(function (wk) { var w = Object.assign({}, plan[wk] || {}); w.ALL = v; plan[wk] = w; });
      c.plan = plan; return c;
    });
  }
  function setWeeks(key, v) {
    update(camp.id, function (c) {
      var plan = Object.assign({}, c.plan || {});
      c.weeks.forEach(function (wk) { var w = Object.assign({}, plan[wk] || {}); if (v) w[key] = v; else delete w[key]; plan[wk] = w; });
      c.plan = plan; return c;
    });
  }
  function setPanel(pid, wks, v) {
    update(camp.id, function (c) {
      var pp = Object.assign({}, c.pplan || {}), m = Object.assign({}, pp[pid] || {});
      wks.forEach(function (wk) { if (v) m[wk] = v; else delete m[wk]; });
      if (Object.keys(m).length) pp[pid] = m; else delete pp[pid];
      c.pplan = pp; return c;
    });
  }
  function addConcept(v) {
    v = String(v || '').trim();
    if (!v) return;
    update(camp.id, function (c) { var l = (c.concepts || []).slice(); if (l.indexOf(v) < 0) l.push(v); c.concepts = l; return c; });
    setNewC('');
  }
  function removeConcept(v) {
    update(camp.id, function (c) { c.concepts = (c.concepts || []).filter(function (x) { return x !== v; }); return c; });
    if (arm && arm.c === v) setArm(null);
  }
  function note(v, where) { zap(v ? '✓ ' + v + ' → ' + where : '✓ Cleared ' + where); }
  var used = {};
  camp.weeks.forEach(function (wk) { var w = (camp.plan || {})[wk] || {}; Object.keys(w).forEach(function (k) { if (w[k]) used[String(w[k]).trim()] = 1; }); });
  Object.keys(camp.pplan || {}).forEach(function (pid) { var m = camp.pplan[pid] || {}; Object.keys(m).forEach(function (wk) { if (m[wk]) used[String(m[wk]).trim()] = 1; }); });
  var placing = drag || arm;
  // Props for a cell that takes a dropped (or clicked-in) creative.
  function dz(key, apply, base) {
    var hot = !!placing && over === key;
    return {
      'data-dz': key,
      onDragOver: function (e) { if (!dragRef.current) return; e.preventDefault(); try { e.dataTransfer.dropEffect = 'copy'; } catch (x) {} if (over !== key) setOver(key); },
      onDragLeave: function (e) { if (over === key && !(e.relatedTarget && e.currentTarget.contains(e.relatedTarget))) setOver(''); },
      onDrop: function (e) { var d = dragRef.current; if (!d) return; e.preventDefault(); dragRef.current = null; setDrag(null); setOver(''); apply(d.c); },
      onClick: arm ? function (e) { var tg = e.target && e.target.tagName; if (tg === 'BUTTON' || tg === 'A') return; apply(arm.c); } : undefined,
      onMouseEnter: arm ? function () { setOver(key); } : undefined,
      onMouseLeave: arm ? function () { setOver(function (o) { return o === key ? '' : o; }); } : undefined,
      style: placing ? Object.assign({}, base, { outline: hot ? '2px solid #0073ea' : '1px dashed #9fc2f2', outlineOffset: -2, background: hot ? '#e6f1fd' : base.background, cursor: arm ? 'copy' : base.cursor }) : base
    };
  }
  function chip(c, i) {
    var t = c ? LF_TINTS[i % LF_TINTS.length] : ['#ffffff', '#4b5563'], picked = !!arm && arm.c === c;
    var removable = c && !used[c] && (camp.concepts || []).indexOf(c) >= 0;
    return h('span', {
      key: c || '__clear', draggable: true, role: 'button', 'aria-pressed': picked, 'data-chip': c || 'Clear',
      title: c ? 'Drag onto a week, a state or a panel. Or click it, then click the cells.' : 'Drag onto a cell to clear it. Or click it, then click the cells.',
      onDragStart: function (e) {
        try { e.dataTransfer.effectAllowed = 'copy'; e.dataTransfer.setData('application/x-mi-creative', c || ''); } catch (x) {}
        var d = { c: c };
        dragRef.current = d;
        setTimeout(function () { if (dragRef.current === d) setDrag(d); }, 0);
      },
      onDragEnd: function () { dragRef.current = null; setDrag(null); setOver(''); },
      onClick: function () { setArm(picked ? null : { c: c }); setOver(''); },
      style: { display: 'inline-flex', alignItems: 'center', gap: 6, background: t[0], color: t[1], border: c ? '1px solid transparent' : '1px dashed #9ca3af', fontWeight: 700, borderRadius: 6, padding: '4px 10px', fontSize: 12, cursor: 'grab', userSelect: 'none', boxShadow: picked ? '0 0 0 2px #0073ea' : 'none' }
    },
      h('span', { 'aria-hidden': true, style: { opacity: 0.55, letterSpacing: -1 } }, '⋮⋮'),
      c || 'Clear',
      removable ? h('button', { onClick: function (e) { e.stopPropagation(); removeConcept(c); }, title: 'Remove ' + c, 'aria-label': 'Remove ' + c, style: { border: 0, background: 'none', color: t[1], cursor: 'pointer', padding: 0, fontSize: 14, lineHeight: 1 } }, '×') : null);
  }
  var flightFrom = camp.weeks[0] || '', flightTo = camp.weeks.length ? lfAddDays(camp.weeks[camp.weeks.length - 1], 6) : '';
  var libQms = (props.creatives || []).filter(function (c) {
    return c.nets && c.nets.qms && String(c.title || '').trim() && (!c.air || !flightTo || c.air <= flightTo) && (!c.end || !flightFrom || c.end >= flightFrom);
  });
  var libPick = libQms.filter(function (c) { return concepts.indexOf(String(c.title || '').trim()) < 0; });
  var sizesList = Object.keys(sizes).filter(Boolean);
  var palette = h('div', { style: Object.assign({}, card, { position: 'sticky', top: 0, zIndex: 5 }) },
    h('div', { style: { display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap', marginBottom: 8 } },
      h('span', { style: lab }, 'Creatives'),
      h('span', { style: { fontSize: 11, color: '#6b7280' } }, view === 'plan'
        ? 'Drag a creative onto a week, a state, or a column heading for every week.'
        : 'Drag a creative onto a panel’s week, a panel name (all its weeks), or a state row.')),
    h('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' } },
      concepts.map(chip),
      concepts.length ? chip('', 0) : null,
      libPick.length ? h('select', { value: '', 'aria-label': 'Add a creative from the Creative Library', onChange: function (e) { addConcept(e.target.value); }, style: Object.assign({}, inp, { width: 260 }) },
        h('option', { value: '' }, 'Add from Creative Library…'),
        libPick.map(function (c) { return h('option', { key: c.keyNumber, value: String(c.title || '').trim() }, String(c.title || '').trim() + (c.keyNumber && c.keyNumber !== c.title ? ' · ' + c.keyNumber : '')); }))
        : libQms.length ? null : h('span', { style: { fontSize: 12, color: '#5E5A55' } }, 'No QMS creatives in the Creative Library yet.'),
      props.setTab ? h('button', { onClick: function () { if (props.setPlatform) props.setPlatform('ooh'); props.setTab('library'); }, style: btn('#fff', '#374151') }, '+ New in Creative Library') : null),
    arm ? h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: '#0073ea', marginTop: 8 } },
      (arm.c ? 'Placing ' + arm.c : 'Clearing') + ': click the cells. Press Esc or click the chip again to stop.',
      h('button', { onClick: function () { setArm(null); setOver(''); }, style: btn('#fff', '#374151') }, 'Done')) : null,
    h('div', { style: { fontSize: 11, color: '#6b7280', marginTop: 8 } },
      (sizesList.length ? sizesList.length + ' sizes. ' : '') + 'Each panel gets the creative in its own size.'));
  var dl = h('datalist', { id: 'lf-concepts-' + camp.id }, concepts.map(function (c) { return h('option', { key: c, value: c }); }));
  var planTable = h('div', { style: card },
    h('div', { style: Object.assign({}, lab, { marginBottom: 4 }) }, 'Creative by week'),
    h('div', { style: { fontSize: 11, color: '#6b7280', marginBottom: 10 } }, 'Drag a creative from Creatives, or type it. A state box overrides all states for that week, and a panel set on the Schedule tab overrides both. Paid + bonus panels live are shown under each state.'),
    dl,
    h('div', { style: { overflowX: 'auto' } }, h('table', { style: { borderCollapse: 'collapse', width: '100%' } },
      h('thead', null, h('tr', null,
        h('th', { style: th }, 'Week'),
        h('th', Object.assign({ title: 'Drop a creative here for all states, every week' }, dz('col-ALL', function (v) { setWeeks('ALL', v); note(v, 'all states, every week'); }, th)), 'All states'),
        states.map(function (s) { return h('th', Object.assign({ key: s, title: 'Drop a creative here for every ' + s + ' week' }, dz('col-' + s, function (v) { setWeeks(s, v); note(v, s + ', every week'); }, th)), s); }))),
      h('tbody', null, camp.weeks.map(function (wk, wi) {
        var w = (camp.plan || {})[wk] || {}, tot = liveCount(wk);
        var allWk = function (v) { setPlan(wk, 'ALL', v); note(v, 'all states, wc ' + lfFmt(wk)); };
        return h('tr', { key: wk },
          h('td', dz('wk-' + wk, allWk, Object.assign({}, td, { whiteSpace: 'nowrap' })), h('div', { style: { fontWeight: 800 } }, 'wc ' + lfFmt(wk, true)), h('div', { style: { fontSize: 10, color: '#6b7280' } }, (tot.p + tot.b) + ((tot.p + tot.b) === 1 ? ' panel' : ' panels'))),
          h('td', dz('all-' + wk, allWk, td), h('div', { style: { display: 'flex', gap: 4, alignItems: 'center' } },
            h('input', { list: 'lf-concepts-' + camp.id, value: w.ALL || '', placeholder: 'creative', onChange: function (e) { setPlan(wk, 'ALL', e.target.value); }, style: Object.assign({}, inp, { width: 170 }) }),
            wi === 0 && w.ALL ? h('button', { onClick: function () { fillAll(w.ALL); }, title: 'Use this creative for every week', style: { border: 'none', background: 'none', color: '#2563eb', fontSize: 11, cursor: 'pointer', whiteSpace: 'nowrap' } }, '↓ all weeks') : null)),
          states.map(function (s) {
            var n = liveCount(wk, s);
            if (!(n.p + n.b)) return h('td', { key: s, style: td }, h('span', { style: { color: '#d1d5db' } }, '–'));
            return h('td', Object.assign({ key: s }, dz(s + '-' + wk, function (v) { setPlan(wk, s, v); note(v, s + ', wc ' + lfFmt(wk)); }, td)),
              h('input', { list: 'lf-concepts-' + camp.id, value: w[s] || '', placeholder: w.ALL || '–', onChange: function (e) { setPlan(wk, s, e.target.value); }, style: Object.assign({}, inp, { width: 120, color: w[s] ? '#111827' : '#6b7280' }) }),
              h('div', { style: { fontSize: 10, color: '#6b7280', marginTop: 2 } }, [n.p ? n.p + ' paid' : '', n.b ? n.b + ' bonus' : ''].filter(Boolean).join(' + ')));
          }));
      })))));

  var artTable = h('div', { style: card },
    h('div', { style: { display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 8 } },
      h('span', { style: lab }, 'Artwork needed'),
      h('span', { style: { fontSize: 11, color: '#6b7280' } }, art.list.length + ' files' + (art.unassigned.bookings ? ' · ' + art.unassigned.bookings + ' bookings still need a creative' : '') + ' · named in QMS’s format (campaign_brand_creative_size)')),
    art.list.length ? h('div', { style: { overflowX: 'auto' } }, h('table', { style: { borderCollapse: 'collapse', width: '100%' } },
      h('thead', null, h('tr', null, ['Creative', 'Size (px)', 'Panels', 'States', 'First live', 'Due', 'File name'].map(function (t) { return h('th', { key: t, style: th }, t); }))),
      h('tbody', null, art.list.map(function (a, i) {
        var ix = concepts.indexOf(a.concept), t = LF_TINTS[(ix < 0 ? 7 : ix) % LF_TINTS.length];
        return h('tr', { key: a.file + i },
          h('td', { style: td }, h('span', { style: { background: t[0], color: t[1], fontWeight: 700, borderRadius: 6, padding: '2px 8px', fontSize: 11 } }, a.concept)),
          h('td', { style: Object.assign({}, td, { fontWeight: 700 }) }, a.px),
          h('td', { style: Object.assign({}, td, { textAlign: 'center' }) }, a.panels.length),
          h('td', { style: td }, a.states.join(', ')),
          h('td', { style: td }, 'wc ' + lfFmt(a.first)),
          h('td', { style: Object.assign({}, td, { color: a.due < new Date().toISOString().slice(0, 10) ? '#b91c1c' : '#111827', fontWeight: 700 }) }, lfFmt(a.due, true)),
          h('td', { style: Object.assign({}, td, { fontFamily: 'ui-monospace,Menlo,monospace', fontSize: 11 }) }, a.file));
      })))) : h('div', { style: { fontSize: 12, color: '#6b7280' } }, 'Add a creative to a week above and the files you need appear here, one per creative per pixel size.'));

  // schedule grid
  var pplan = camp.pplan || {};
  var stBlocks = states.map(function (st) {
    var ps = lfPanelsSorted(camp).filter(function (p) { return p.state === st; });
    var stBase = Object.assign({}, td, { background: '#f9fafb', fontWeight: 800 });
    return [h('tr', { key: st + '-h' },
      h('td', Object.assign({ colSpan: 5, title: 'Drop a creative here for every ' + st + ' week' }, dz('sst-' + st, function (v) { setWeeks(st, v); note(v, st + ', every week'); }, stBase)), st + ' · ' + ps.length + (ps.length === 1 ? ' panel' : ' panels')),
      camp.weeks.map(function (wk) {
        var n = liveCount(wk, st), base = Object.assign({}, td, { background: '#f9fafb', textAlign: 'center', fontSize: 11, color: '#6b7280' });
        if (!(n.p + n.b)) return h('td', { key: wk, style: base }, '');
        return h('td', Object.assign({ key: wk, title: 'Drop a creative here for ' + st + ', wc ' + lfFmt(wk) }, dz('sw-' + st + '-' + wk, function (v) { setPlan(wk, st, v); note(v, st + ', wc ' + lfFmt(wk)); }, base)), n.p + n.b);
      }))]
      .concat(ps.map(function (p) {
        var live = Object.keys(p.weeks).sort();
        var onPanel = function (wks, where) {
          return function (v) {
            setPanel(p.id, wks, v);
            zap(v ? '✓ ' + v + ' → ' + p.id + ' ' + where + (p.px ? ' (' + p.px + ')' : '') : '✓ ' + p.id + ' ' + where + ' follows the week plan again');
          };
        };
        return h('tr', { key: p.id },
          h('td', Object.assign({ title: 'Drop a creative here for all of ' + p.id + '’s weeks' + (p.px ? ' (' + p.px + ')' : '') }, dz('p-' + p.id, onPanel(live, 'every week'), Object.assign({}, td, { fontWeight: 700, whiteSpace: 'nowrap' }))), p.link ? h('a', { href: p.link, target: '_blank', rel: 'noreferrer', style: { color: '#111827' } }, p.id) : p.id),
          h('td', { style: Object.assign({}, td, { maxWidth: 260 }) }, h('div', { style: { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, [p.addr, p.suburb].filter(Boolean).join(', '))),
          h('td', { style: Object.assign({}, td, { whiteSpace: 'nowrap', color: p.px ? undefined : '#b91c1c', fontWeight: p.px ? undefined : 700 }) }, p.px || 'no size'),
          h('td', { style: Object.assign({}, td, { textAlign: 'center' }) }, p.dur == null ? '' : p.dur + 's'),
          h('td', { style: Object.assign({}, td, { fontSize: 11, color: '#6b7280', whiteSpace: 'nowrap' }) }, p.illum && !/^all day$/i.test(p.illum) ? p.illum.replace(/\s+One Advertiser Only\.?/i, ' (one advertiser)') : ''),
          camp.weeks.map(function (wk) {
            var m = p.weeks[wk];
            if (!m) return h('td', { key: wk, style: Object.assign({}, td, { textAlign: 'center', color: '#e5e7eb' }) }, p.na.indexOf(wk) >= 0 ? 'n/a' : '');
            var c = lfConcept(camp, wk, p.state, p.id), own = !!(pplan[p.id] && pplan[p.id][wk]);
            var ix = concepts.indexOf(c), t = ix >= 0 ? LF_TINTS[ix % LF_TINTS.length] : ['#fff', '#b91c1c'];
            var base = Object.assign({}, td, { textAlign: 'center', background: t[0], color: t[1], fontWeight: 800, fontSize: 11, border: ix < 0 ? '1px dashed #fca5a5' : undefined, boxShadow: own ? 'inset 0 0 0 2px ' + t[1] : undefined });
            var tip = (c ? c + ' · ' + lfFileName(camp, c, p.px) : 'No creative yet') + (m === 'b' ? ' (bonus)' : '') + (own ? ' · set on this panel' : '');
            return h('td', Object.assign({ key: wk, title: tip }, dz('c-' + p.id + '-' + wk, onPanel([wk], 'wc ' + lfFmt(wk)), base)), m === 'b' ? 'B' : 'P');
          }));
      }));
  });
  var legend = h('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 10, fontSize: 11, color: '#6b7280' } },
    'P = paid, B = bonus. Hover a week to see the file in that panel’s size.',
    concepts.map(function (c, i) { var t = LF_TINTS[i % LF_TINTS.length]; return h('span', { key: c, style: { background: t[0], color: t[1], fontWeight: 700, borderRadius: 6, padding: '2px 8px' } }, c); }),
    h('span', { style: { border: '1px dashed #fca5a5', color: '#b91c1c', borderRadius: 6, padding: '1px 7px', fontWeight: 700 } }, 'no creative yet'),
    h('span', { style: { boxShadow: 'inset 0 0 0 2px #374151', color: '#374151', borderRadius: 6, padding: '2px 8px', fontWeight: 700 } }, 'set on this panel'));
  var grid = h('div', { style: card }, legend, h('div', { style: { overflowX: 'auto' } }, h('table', { style: { borderCollapse: 'collapse', width: '100%' } },
    h('thead', null, h('tr', null, ['Panel', 'Location', 'Size (px)', 'Slot', 'Hours'].map(function (t) { return h('th', { key: t, style: th }, t); }),
      camp.weeks.map(function (wk) { return h('th', Object.assign({ key: wk, title: 'Drop a creative here for all states, wc ' + lfFmt(wk) }, dz('swk-' + wk, function (v) { setPlan(wk, 'ALL', v); note(v, 'all states, wc ' + lfFmt(wk)); }, Object.assign({}, th, { textAlign: 'center' }))), 'wc ' + lfFmt(wk)); }))),
    h('tbody', null, stBlocks))));

  return h('div', null, header, pills, summary, flagBox, tabs, palette, view === 'plan' ? h('div', null, planTable, artTable) : grid);
}

// ---- 7-Eleven (QMS The Convenience Network, programmatic) ----
// Always on, but only inside set time windows. Creative can change by day, window and market, so a week
// is planned as day -> window -> market -> rotation, with an all-markets rotation that a market can override.
// QMS weeks run Monday to Sunday; artwork and MI go to production@qmsmedia.com the Monday before.
var TCN_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
var TCN_SIZE = { w: 1080, h: 1920, px: '1080x1920' };
var TCN_DEFAULT = {
  qmsId: '',
  markets: ['NSW', 'VIC', 'QLD', 'SA', 'WA'],
  windows: [
    { id: 'am', days: [0, 1, 2, 3, 4], from: '04:00', to: '08:00' },
    { id: 'thfr', days: [3, 4], from: '19:00', to: '22:00' },
    { id: 'satam', days: [5], from: '06:00', to: '08:00' },
    { id: 'wkpm', days: [5, 6], from: '16:00', to: '24:00' }
  ],
  weeks: {}
};
function tcnTime(t) {
  if (t === '24:00' || t === '00:00') return t === '24:00' ? 'midnight' : '12am';
  var p = String(t || '').split(':'), h = parseInt(p[0], 10), m = p[1] || '00';
  if (isNaN(h)) return '';
  var ap = h >= 12 ? 'pm' : 'am', hh = h % 12 === 0 ? 12 : h % 12;
  return hh + (m !== '00' ? ':' + m : '') + ap;
}
function tcnWinLabel(w) { return tcnTime(w.from) + '–' + tcnTime(w.to); }
function tcnDaysLabel(days) {
  var d = days.slice().sort(function (a, b) { return a - b; }), out = [], i = 0;
  while (i < d.length) {
    var j = i;
    while (j + 1 < d.length && d[j + 1] === d[j] + 1) j++;
    out.push(j > i ? TCN_DAYS[d[i]] + '–' + TCN_DAYS[d[j]] : TCN_DAYS[d[i]]);
    i = j + 1;
  }
  return out.join(', ');
}
function tcnMonday(iso) {
  var d = new Date(iso + 'T00:00:00Z'); var wd = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - wd); return d.toISOString().slice(0, 10);
}
function tcnAddDays(iso, n) { var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function tcnCell(tcn, wk, d, wid) { return (((tcn.weeks || {})[wk] || {})[d] || {})[wid] || {}; }
// Slots hold uploaded creatives by id ({id, s}). Older entries typed a name ({c, s}); those match an
// uploaded creative with the same name, otherwise they show as not uploaded.
function tcnAsset(tcn, x) {
  var lib = tcn.library || [];
  if (!x) return null;
  if (x.id) return lib.find(function (a) { return a.id === x.id; }) || null;
  var n = String(x.c || '').trim().toLowerCase();
  return n ? lib.find(function (a) { return String(a.name || '').trim().toLowerCase() === n; }) || null : null;
}
function tcnKeyOf(tcn, x) {
  var a = tcnAsset(tcn, x);
  return a ? 'a:' + a.id : x.id ? 'gone:' + x.id : 'n:' + String(x.c || '').trim();
}
// Name, QMS file name and any problem for a rotation key.
function tcnInfo(tcn, key) {
  if (key.indexOf('a:') === 0) {
    var a = (tcn.library || []).find(function (x) { return 'a:' + x.id === key; });
    if (a) return { asset: a, name: a.name, file: tcnFile(tcn, a), problem: (a.issues || []).length ? a.name + ': ' + a.issues.join(', ') : '' };
  }
  if (key.indexOf('gone:') === 0 || key.indexOf('a:') === 0) return { asset: null, name: 'Removed creative', file: 'TBC', problem: 'a slot uses a creative that has been removed' };
  var n = key.slice(2);
  return { asset: null, name: n, file: tcnFile(tcn, n), problem: n + ' has not been uploaded' };
}
// Rotation running in one market: its own entries if it has an override, otherwise the all-markets ones.
function tcnRot(tcn, wk, d, wid, mkt) {
  var c = tcnCell(tcn, wk, d, wid);
  var e = (mkt && c[mkt]) ? c[mkt] : (c.ALL || []);
  return e.filter(function (x) { return (x.id || String(x.c || '').trim()) && (parseFloat(x.s) || 0) > 0; });
}
function tcnSig(tcn, entries) {
  return entries.map(function (x) { return tcnKeyOf(tcn, x) + ':' + (parseFloat(x.s) || 0); }).sort().join('|');
}
function tcnWindowsSorted(tcn) {
  return (tcn.windows || []).slice().sort(function (a, b) {
    var da = Math.min.apply(null, a.days.length ? a.days : [9]), db = Math.min.apply(null, b.days.length ? b.days : [9]);
    return (da - db) || (a.from < b.from ? -1 : a.from > b.from ? 1 : 0);
  });
}
// Columns for the grid and MI: per window, back-to-back days with identical rotations in every market
// share a column; markets only split out where their rotation differs. rot is keyed by tcnKeyOf.
function tcnColumns(tcn, wk) {
  var cols = [], gaps = [];
  tcnWindowsSorted(tcn).forEach(function (w) {
    var days = w.days.slice().sort(function (a, b) { return a - b; });
    var runs = [];
    days.forEach(function (d) {
      var map = {};
      tcn.markets.forEach(function (m) { map[m] = tcnSig(tcn, tcnRot(tcn, wk, d, w.id, m)); });
      var key = JSON.stringify(map), last = runs[runs.length - 1];
      if (last && last.key === key && last.days[last.days.length - 1] === d - 1) last.days.push(d);
      else runs.push({ key: key, map: map, days: [d] });
    });
    runs.forEach(function (r) {
      var groups = [];
      tcn.markets.forEach(function (m) {
        var g = groups.find(function (x) { return x.sig === r.map[m]; });
        if (g) g.markets.push(m); else groups.push({ sig: r.map[m], markets: [m] });
      });
      groups.forEach(function (g) {
        if (!g.sig) { gaps.push(tcnDaysLabel(r.days) + ' ' + tcnWinLabel(w) + ' ' + g.markets.join('/')); return; }
        var rot = {};
        tcnRot(tcn, wk, r.days[0], w.id, g.markets[0]).forEach(function (x) { var k = tcnKeyOf(tcn, x); rot[k] = (rot[k] || 0) + (parseFloat(x.s) || 0); });
        cols.push({
          win: w, days: r.days, markets: g.markets, all: g.markets.length === tcn.markets.length,
          time: tcnWinLabel(w), dayLabel: tcnDaysLabel(r.days),
          marketLabel: g.markets.length === tcn.markets.length ? 'All markets' : g.markets.join(' + '),
          rot: rot
        });
      });
    });
  });
  return { cols: cols, gaps: gaps };
}
// QMS naming: campaignnumber_brandname_campaignname_filedimensions (no spaces or special characters).
function tcnFile(tcn, assetOrName) {
  var id = String(tcn.qmsId || '').replace(/^0+/, '') || 'CAMPAIGNNO';
  var a = assetOrName && typeof assetOrName === 'object' ? assetOrName : null;
  var n = a ? a.name : assetOrName;
  var c = String(n || '').trim().replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  var px = a && a.w && a.h ? a.w + 'x' + a.h : TCN_SIZE.px;
  return [id, 'PointsBet', c || 'TBC', px].join('_');
}
function tcnRound(rot) { return typeof usRound5 === 'function' ? usRound5(rot, function (k) { return k; }) : rot; }
// QMS MI rows: one per column per creative, with dates, times and market.
function tcnMIRows(tcn, wk) {
  var out = [];
  tcnColumns(tcn, wk).cols.forEach(function (col) {
    var r = tcnRound(col.rot);
    Object.keys(r).sort(function (a, b) { return (parseFloat(r[b]) - parseFloat(r[a])) || (a < b ? -1 : 1); }).forEach(function (k) {
      var info = tcnInfo(tcn, k);
      out.push({
        state: col.all ? 'All markets' : col.markets.join(', '), start: tcnAddDays(wk, col.days[0]), end: tcnAddDays(wk, col.days[col.days.length - 1]),
        from: col.win.from, to: col.win.to === '24:00' ? '23:59' : col.win.to, days: col.dayLabel,
        share: parseFloat(r[k]) / 100, creative: info.name, file: info.file, problem: info.problem
      });
    });
  });
  return out;
}
function tcnCreatives(tcn, wk) {
  var seen = {}, out = [];
  tcnColumns(tcn, wk).cols.forEach(function (col) {
    Object.keys(col.rot).forEach(function (k) {
      if (!seen[k]) { var info = tcnInfo(tcn, k); seen[k] = { key: k, creative: info.name, file: info.file, asset: info.asset, problem: info.problem, slots: [], where: [] }; out.push(seen[k]); }
      var s = col.dayLabel + ' ' + col.time, slot = seen[k].slots.find(function (x) { return x.k === s; });
      if (!slot) { slot = { k: s, markets: [] }; seen[k].slots.push(slot); }
      col.markets.forEach(function (m) { if (slot.markets.indexOf(m) < 0) slot.markets.push(m); });
    });
  });
  out.forEach(function (o) {
    o.where = o.slots.map(function (sl) {
      var all = sl.markets.length === tcn.markets.length;
      return sl.k + (all ? '' : ' (' + tcn.markets.filter(function (m) { return sl.markets.indexOf(m) >= 0; }).join(', ') + ')');
    });
  });
  return out;
}
// QMS TCN specs: 1080x1920 portrait, JPEG (72dpi, max 5MB, not CMYK or greyscale) or MP4 up to 10s at
// 3,500-5,000 kbps, no audio needed.
function tcnSpecIssues(a) {
  var out = [];
  if (a.type !== 'image' && a.type !== 'video') out.push('QMS takes JPEG or MP4 only');
  if (a.type === 'image' && !/^\.jpe?g$/i.test(a.ext || '')) out.push('QMS takes JPEG, not ' + String(a.ext || '').replace('.', '').toUpperCase());
  if (a.w && a.h && (a.w !== TCN_SIZE.w || a.h !== TCN_SIZE.h)) out.push('is ' + a.w + 'x' + a.h + ', needs 1080x1920 portrait');
  if (a.type === 'image' && a.bytes > 5 * 1024 * 1024) out.push('over the 5MB limit');
  if (a.type === 'image' && a.colour === 'cmyk') out.push('CMYK JPEGs are not supported');
  if (a.type === 'image' && a.colour === 'grey') out.push('greyscale JPEGs are not supported');
  if (a.type === 'video' && a.dur > 10.05) out.push('runs ' + (Math.round(a.dur * 10) / 10) + 's, max 10s');
  if (a.type === 'video' && a.kbps && (a.kbps < 3500 || a.kbps > 5000)) out.push('bitrate ' + Math.round(a.kbps).toLocaleString() + ' kbps, QMS wants 3,500 to 5,000');
  return out;
}
// Opening a week with nothing planned copies the most recent earlier week.
function tcnCarry(tcn, wk) {
  if ((tcn.weeks || {})[wk]) return null;
  var prev = Object.keys(tcn.weeks || {}).filter(function (k) { return k < wk; }).sort();
  if (!prev.length) return null;
  return JSON.parse(JSON.stringify(tcn.weeks[prev[prev.length - 1]]));
}

function tcnFmt(iso, yr) { if (!iso) return ''; var p = iso.split('-'); return p[2] + '/' + p[1] + (yr ? '/' + p[0] : ''); }
function tcnBytes(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + 'MB' : Math.round(n / 1024) + 'KB'; }

// ---- 7-Eleven creative files ----
// Uploaded files stay on the computer they were uploaded from (IndexedDB), so they can be downloaded again
// under QMS's file name. Their details and a small thumbnail sync with the rest of the planner, so every
// device can schedule them.
var TCN_IDB = 'pointsbet-mi-planner-files';
function tcnDB() {
  return new Promise(function (res, rej) {
    if (!window.indexedDB) { rej(new Error('No browser file storage')); return; }
    var r = indexedDB.open(TCN_IDB, 1);
    r.onupgradeneeded = function () { r.result.createObjectStore('files'); };
    r.onsuccess = function () { res(r.result); };
    r.onerror = function () { rej(r.error); };
  });
}
function tcnStore(mode, fn) {
  return tcnDB().then(function (db) {
    return new Promise(function (res, rej) {
      var tx = db.transaction('files', mode), req = fn(tx.objectStore('files'));
      tx.oncomplete = function () { res(req && req.result); };
      tx.onerror = function () { rej(tx.error); };
    });
  });
}
function tcnPutFile(id, blob) { return tcnStore('readwrite', function (s) { return s.put(blob, id); }); }
function tcnGetFile(id) { return tcnStore('readonly', function (s) { return s.get(id); }); }
function tcnDelFile(id) { return tcnStore('readwrite', function (s) { return s.delete(id); }); }
// Colour model of a JPEG from its frame header: 4 components is CMYK, 1 is greyscale.
function tcnJpegColour(buf) {
  var b = new Uint8Array(buf), i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xFF) { i++; continue; }
    var m = b[i + 1];
    if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) { var n = b[i + 9]; return n === 4 ? 'cmyk' : n === 1 ? 'grey' : 'rgb'; }
    if (m === 0xD8 || m === 0x01 || m === 0xFF || (m >= 0xD0 && m <= 0xD7)) { i += m === 0xFF ? 1 : 2; continue; }
    i += 2 + ((b[i + 2] << 8) | b[i + 3]);
  }
  return '';
}
function tcnNameFromFile(fn) {
  var n = String(fn || '').replace(/\.[a-z0-9]+$/i, '').replace(/^(\d+[_ -]+)?PointsBet[_ -]+/i, '').replace(/[_ -]?\d{3,4}x\d{3,4}$/i, '');
  return n.replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim() || 'Creative';
}
// Reads a dropped file: size, length and a thumbnail, then checks it against QMS's TCN specs.
function tcnReadFile(f) {
  return new Promise(function (resolve) {
    var ext = '.' + String(f.name.split('.').pop() || '').toLowerCase();
    var type = /^video\//.test(f.type) || ext === '.mp4' || ext === '.mov' ? 'video' : /^image\//.test(f.type) ? 'image' : 'other';
    var a = { id: 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: tcnNameFromFile(f.name), file: f.name, type: type, ext: ext,
      w: 0, h: 0, dur: 0, bytes: f.size, kbps: 0, colour: '', thumb: '', added: new Date().toISOString().slice(0, 10) };
    var url = URL.createObjectURL(f), done = false;
    function finish() {
      if (done) return; done = true;
      URL.revokeObjectURL(url);
      a.issues = tcnSpecIssues(a);
      resolve(a);
    }
    function thumb(el, w, h) {
      try {
        var cw = 54, ch = Math.round(54 * h / w) || 96;
        if (ch > 120) { ch = 120; cw = Math.round(120 * w / h); }
        var cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
        cv.getContext('2d').drawImage(el, 0, 0, cw, ch);
        a.thumb = cv.toDataURL('image/jpeg', 0.7);
      } catch (e) {}
    }
    setTimeout(finish, 10000);
    if (type === 'image') {
      var img = new Image();
      img.onload = function () {
        a.w = img.naturalWidth; a.h = img.naturalHeight; thumb(img, a.w, a.h);
        if (/^\.jpe?g$/.test(ext) && f.slice) {
          var rd = new FileReader();
          rd.onload = function () { a.colour = tcnJpegColour(rd.result); finish(); };
          rd.onerror = finish;
          rd.readAsArrayBuffer(f.slice(0, 262144));
        } else finish();
      };
      img.onerror = finish;
      img.src = url;
    } else if (type === 'video') {
      var v = document.createElement('video');
      v.muted = true; v.preload = 'auto'; v.playsInline = true;
      v.onloadedmetadata = function () {
        a.w = v.videoWidth; a.h = v.videoHeight; a.dur = v.duration || 0;
        if (a.dur) a.kbps = f.size * 8 / 1000 / a.dur;
        try { v.currentTime = Math.min(0.5, a.dur / 2); } catch (e) { finish(); }
      };
      v.onseeked = function () { thumb(v, a.w, a.h); finish(); };
      v.onerror = finish;
      v.src = url;
    } else finish();
  });
}
function tcnUsage(tcn, id) {
  var weeks = {};
  Object.keys(tcn.weeks || {}).forEach(function (wk) {
    var w = tcn.weeks[wk] || {};
    Object.keys(w).forEach(function (d) { Object.keys(w[d] || {}).forEach(function (wid) { Object.keys(w[d][wid] || {}).forEach(function (m) {
      (w[d][wid][m] || []).forEach(function (x) { if (x.id === id) weeks[wk] = 1; });
    }); }); });
  });
  return Object.keys(weeks).sort();
}

// Workbook for QMS: the one-page grid, their MI template with dates, times and markets, and the artwork list.
function tcnExport(tcn, wk, XLSX, zap) {
  try {
    var hasStyles = XLSX !== XLSX_NPM;
    var INK = '1F2937', MID = '4B5563', PAPER = 'F3F4F6', LINE = 'D1D5DB';
    var thin = { style: 'thin', color: { rgb: LINE } }, box = { top: thin, bottom: thin, left: thin, right: thin };
    var serial = function (iso) { var p = iso.split('-'); return (Date.UTC(+p[0], +p[1] - 1, +p[2]) - Date.UTC(1899, 11, 30)) / 86400000; };
    function sheet(rows, widths, merges, heights) {
      var ws = XLSX.utils.aoa_to_sheet(rows.map(function (r) { return r.map(function (c) { return c && typeof c === 'object' ? (c.v == null ? '' : c.v) : (c == null ? '' : c); }); }));
      rows.forEach(function (r, ri) {
        r.forEach(function (c, ci) {
          var a = XLSX.utils.encode_cell({ r: ri, c: ci });
          if (!ws[a]) ws[a] = { t: 's', v: '' };
          var o = c && typeof c === 'object' ? c : {};
          if (o.date) ws[a] = { t: 'n', v: serial(o.date), z: 'dd/mm/yyyy' };
          if (o.z) ws[a].z = o.z;
          if (hasStyles) ws[a].s = { font: { name: 'Calibri', sz: 11, bold: !!o.b, color: { rgb: o.color || INK } }, fill: o.fill ? { patternType: 'solid', fgColor: { rgb: o.fill } } : undefined, border: o.box ? box : undefined, alignment: { vertical: 'center', horizontal: o.align, wrapText: !!o.wrap } };
        });
      });
      ws['!cols'] = widths.map(function (w) { return { wch: w }; });
      if (merges) ws['!merges'] = merges;
      if (heights) ws['!rows'] = heights;
      return ws;
    }
    var res = tcnColumns(tcn, wk), cols = res.cols;
    if (!cols.length) { zap('⚠ Nothing planned for wc ' + tcnFmt(wk) + ' yet'); return; }
    var due = tcnAddDays(wk, -7), wb = XLSX.utils.book_new();

    // Instructions: windows across, creatives down, each column adds to 100%
    var rounded = cols.map(function (c) { return tcnRound(c.rot); });
    var keys = [];
    cols.forEach(function (c) { Object.keys(c.rot).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); });
    var n = cols.length, rows = [], merges = [];
    rows.push([{ v: '7-Eleven Material Instructions ' + String.fromCharCode(8212) + ' WC ' + tcnFmt(wk, true) + ' (Mon' + String.fromCharCode(8211) + 'Sun)', b: true }]);
    rows.push([{ v: 'QMS The Convenience Network · ' + TCN_SIZE.px + ' portrait · JPEG or MP4 up to 10s · artwork and MI to production@qmsmedia.com by Mon ' + tcnFmt(due, true) }]);
    rows.push([]);
    var h1 = [{ v: 'KEY / FILE NAME', b: true, fill: PAPER, box: true }, { v: 'CREATIVE', b: true, fill: PAPER, box: true }];
    var h2 = [{ v: '', fill: PAPER, box: true }, { v: '', fill: PAPER, box: true }];
    merges.push({ s: { r: 3, c: 0 }, e: { r: 4, c: 0 } }, { s: { r: 3, c: 1 }, e: { r: 4, c: 1 } });
    var start = 2;
    cols.forEach(function (c, i) {
      var sameAsPrev = i > 0 && cols[i - 1].win.id === c.win.id;
      h1.push({ v: sameAsPrev ? '' : c.time, b: true, color: 'FFFFFF', fill: MID, box: true, align: 'center' });
      h2.push({ v: c.dayLabel + (c.all ? '' : '\n' + c.marketLabel), b: true, fill: PAPER, box: true, align: 'center', wrap: true });
      var last = i === n - 1 || cols[i + 1].win.id !== c.win.id;
      if (last) { if (2 + i > start) merges.push({ s: { r: 3, c: start }, e: { r: 3, c: 2 + i } }); start = 3 + i; }
    });
    rows.push(h1, h2);
    var problems = [];
    keys.forEach(function (k) {
      var info = tcnInfo(tcn, k);
      if (info.problem) problems.push(info.problem);
      rows.push([{ v: info.file, b: true, box: true, color: info.asset ? undefined : 'C00000' }, { v: info.name, box: true }].concat(rounded.map(function (r) {
        return r[k] != null ? { v: r[k] + '%', b: true, box: true, align: 'center' } : { v: String.fromCharCode(8211), color: '9CA3AF', box: true, align: 'center' };
      })));
    });
    rows.push([{ v: '' }, { v: 'Total', b: true, color: MID, align: 'right' }].concat(rounded.map(function (r) {
      var t = Object.keys(r).reduce(function (s, k) { return s + parseFloat(r[k]); }, 0);
      return { v: t + '%', b: true, color: t === 100 ? MID : 'C00000', align: 'center' };
    })));
    var heights = []; heights[4] = { hpt: 32 };
    XLSX.utils.book_append_sheet(wb, sheet(rows, [44, 26].concat(cols.map(function () { return 15; })), merges, heights), 'Instructions');

    // QMS Material Instructions template
    var H = function (t) { return { v: t, b: true, fill: PAPER, box: true }; };
    var mr = [[{ v: 'QMS MEDIA - DIGITAL MATERIAL INSTRUCTIONS', b: true }], ['Campaign ID', tcn.qmsId || ''], ['Campaign Name', 'PointsBet - The Convenience Network (7-Eleven)'],
      ['Client', 'PointsBet'], ['Brand', 'PointsBet'], ['Start Date', { date: wk }], ['End Date', { date: tcnAddDays(wk, 6) }],
      ['Panel Type', 'Panel ID', 'Address', 'Suburb', 'State', 'Postcode', 'Start Date', 'End Date', 'SoT %', 'Pixel Width', 'Pixel Height', 'Booking Type', 'Consecutive Location', 'Code', 'Start Time', 'End Time', 'Share %', 'Key Number/File Name'].map(H)];
    tcnMIRows(tcn, wk).forEach(function (r) {
      var B = function (v, o) { return Object.assign({ v: v, box: true }, o || {}); };
      mr.push([B('The Convenience Network'), B(''), B(''), B(''), B(r.state, { b: true }), B(''), B('', { date: r.start }), B('', { date: r.end }), B(''), B(TCN_SIZE.w), B(TCN_SIZE.h),
        B('Programmatic'), B(''), B(''), B(r.from), B(r.to), B(r.share, { z: '0%' }), B(r.file, r.problem && r.file === 'TBC' ? { color: 'C00000', b: true } : {})]);
    });
    XLSX.utils.book_append_sheet(wb, sheet(mr, [24, 9, 9, 9, 22, 9, 12, 12, 7, 11, 11, 13, 10, 7, 10, 9, 8, 46]), 'Material Instructions');

    // Artwork: the uploaded files, under the names QMS wants
    var ar = [[{ v: '7-Eleven artwork ' + String.fromCharCode(8212) + ' WC ' + tcnFmt(wk, true), b: true }], [],
      [H('Creative'), H('File name for QMS'), H('Uploaded file'), H('Format'), H('Size'), H('File size'), H('Spec check'), H('Runs'), H('Due')]];
    tcnCreatives(tcn, wk).forEach(function (c) {
      var a = c.asset, issues = a ? (a.issues || []) : [c.problem];
      ar.push([{ v: c.creative, b: true, box: true }, { v: a ? c.file + a.ext : c.file, box: true }, { v: a ? a.file : 'Not uploaded', box: true, color: a ? undefined : 'C00000' },
        { v: a ? (a.type === 'video' ? 'MP4, ' + (Math.round(a.dur * 10) / 10) + 's' : String(a.ext).replace('.', '').toUpperCase()) : '', box: true },
        { v: a && a.w ? a.w + 'x' + a.h : '', box: true }, { v: a ? tcnBytes(a.bytes) : '', box: true },
        { v: issues.length ? issues.join('; ') : 'Meets QMS specs', box: true, wrap: true, color: issues.length ? 'C00000' : '166534' },
        { v: c.where.join('; '), box: true, wrap: true }, { v: '', date: due, box: true }]);
    });
    XLSX.utils.book_append_sheet(wb, sheet(ar, [26, 50, 34, 12, 12, 10, 36, 56, 12]), 'Artwork');

    var name = '7-Eleven MI WC' + wk + '.xlsx';
    var out = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    var url = URL.createObjectURL(new Blob([out], { type: 'application/octet-stream' }));
    var a2 = document.createElement('a'); a2.href = url; a2.download = name;
    document.body.appendChild(a2); a2.click(); document.body.removeChild(a2);
    setTimeout(function () { URL.revokeObjectURL(url); }, 150);
    var warn = [];
    if (!tcn.qmsId) warn.push('no QMS campaign number, file names use CAMPAIGNNO');
    if (res.gaps.length) warn.push('no creative for ' + res.gaps.join('; '));
    if (problems.length) warn.push(problems.join('; '));
    zap(warn.length ? '✓ 7-Eleven MI exported · ⚠ ' + warn.join(' · ') : '✓ 7-Eleven MI exported (' + cols.length + ' columns)');
  } catch (e) { zap('⚠ Export failed: ' + (e && e.message ? e.message : e)); }
}

function SevenEleven(props) {
  var h = React.createElement;
  var tcn = props.tcn || TCN_DEFAULT, setTcn = props.setTcn, zap = props.zap, getXLSX = props.getXLSX;
  var today = new Date(), todayISO = today.getFullYear() + '-' + ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2);
  var stWk = React.useState(tcnAddDays(tcnMonday(todayISO), 7)), wk = stWk[0], setWk = stWk[1];
  var stDay = React.useState(0), day = stDay[0], setDay = stDay[1];
  var stSet = React.useState(false), showSet = stSet[0], setShowSet = stSet[1];
  var stDrop = React.useState(false), dropOn = stDrop[0], setDropOn = stDrop[1];
  var stBusy = React.useState(0), busy = stBusy[0], setBusy = stBusy[1];
  var fileRef = React.useRef(null);
  var lib = tcn.library || [];
  var nWeeks = Object.keys(tcn.weeks || {}).length;
  React.useEffect(function () {
    var c = tcnCarry(tcn, wk);
    if (c) setTcn(function (p) { var w = Object.assign({}, p.weeks || {}); if (w[wk]) return p; w[wk] = c; return Object.assign({}, p, { weeks: w }); });
  }, [wk, nWeeks]);

  var card = { background: '#fff', borderRadius: 12, padding: '14px 16px', marginBottom: 14, boxShadow: '0 1px 4px rgba(17,24,39,.07)' };
  var lab = { fontSize: 11, fontWeight: 800, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '.05em' };
  var inp = { border: '1px solid #d1d5db', borderRadius: 6, padding: '3px 6px', fontSize: 12 };
  var th = { padding: '6px 8px', fontSize: 11, fontWeight: 800, color: '#374151', background: '#f3f4f6', borderBottom: '1px solid #e5e7eb', textAlign: 'left', whiteSpace: 'nowrap' };
  var td = { padding: '6px 8px', fontSize: 12, borderBottom: '1px solid #f1f5f9', verticalAlign: 'top' };
  var link = { border: 'none', background: 'none', color: '#2563eb', fontSize: 11, cursor: 'pointer', padding: '2px 0' };

  function upd(fn) { setTcn(function (p) { var n = JSON.parse(JSON.stringify(p || TCN_DEFAULT)); fn(n); return n; }); }
  function setCell(d, wid, mkt, entries) {
    upd(function (n) {
      n.weeks = n.weeks || {}; var w = n.weeks[wk] = n.weeks[wk] || {}; var dd = w[d] = w[d] || {}; var c = dd[wid] = dd[wid] || {};
      if (entries == null) delete c[mkt]; else c[mkt] = entries;
    });
  }
  function copyDay(from, targets) {
    upd(function (n) {
      var w = n.weeks[wk] = n.weeks[wk] || {};
      targets.forEach(function (t) { if (t !== from) w[t] = JSON.parse(JSON.stringify(w[from] || {})); });
    });
    zap('✓ ' + TCN_DAYS[from] + ' copied to ' + targets.filter(function (t) { return t !== from; }).map(function (t) { return TCN_DAYS[t]; }).join(', '));
  }
  function evenSplit(n) { var out = [], base = Math.floor(100 / n / 5) * 5; for (var i = 0; i < n; i++) out.push(base); out[0] += 100 - base * n; return out; }

  // ---- uploads ----
  function addFiles(files) {
    var list = Array.prototype.slice.call(files || []);
    if (!list.length) return;
    setBusy(function (b) { return b + list.length; });
    Promise.all(list.map(function (f) {
      return tcnReadFile(f).then(function (a) { return tcnPutFile(a.id, f).then(function () { return a; }, function () { a.noFile = true; return a; }); });
    })).then(function (assets) {
      var skipped = [];
      upd(function (n) {
        n.library = n.library || [];
        assets.forEach(function (a) {
          if (n.library.some(function (x) { return x.file === a.file && x.bytes === a.bytes; })) { skipped.push(a.file); return; }
          delete a.noFile; n.library.push(a);
        });
      });
      setBusy(function (b) { return Math.max(0, b - list.length); });
      var bad = assets.filter(function (a) { return (a.issues || []).length; });
      zap('✓ ' + (assets.length - skipped.length) + ' creative' + (assets.length - skipped.length === 1 ? '' : 's') + ' added' +
        (skipped.length ? ' · already uploaded: ' + skipped.join(', ') : '') + (bad.length ? ' · ⚠ ' + bad.length + ' outside QMS specs' : ''));
    });
  }
  function download(a) {
    tcnGetFile(a.id).then(function (blob) {
      if (!blob) { zap('⚠ ' + a.file + ' was uploaded on another computer. Upload it again here to download it.'); return; }
      var url = URL.createObjectURL(blob), el = document.createElement('a');
      el.href = url; el.download = tcnFile(tcn, a) + a.ext;
      document.body.appendChild(el); el.click(); document.body.removeChild(el);
      setTimeout(function () { URL.revokeObjectURL(url); }, 500);
    }, function () { zap('⚠ This browser can’t read stored files'); });
  }
  function removeAsset(a) {
    var used = tcnUsage(tcn, a.id);
    if (!window.confirm('Remove ' + a.name + (used.length ? '? It’s scheduled in ' + used.length + ' week' + (used.length === 1 ? '' : 's') + ', which will show it as removed.' : '?'))) return;
    upd(function (n) { n.library = (n.library || []).filter(function (x) { return x.id !== a.id; }); });
    tcnDelFile(a.id).catch(function () {});
  }
  function onDropFiles(e) {
    if (!e.dataTransfer || !e.dataTransfer.files || !e.dataTransfer.files.length) return;
    e.preventDefault(); setDropOn(false); addFiles(e.dataTransfer.files);
  }
  var tiles = lib.map(function (a) {
    var ok = !(a.issues || []).length;
    return h('div', { key: a.id, draggable: true, title: 'Drag onto a slot below',
      onDragStart: function (e) { e.dataTransfer.setData('text/plain', 'tcn:' + a.id); e.dataTransfer.effectAllowed = 'copy'; },
      style: { display: 'flex', gap: 10, alignItems: 'flex-start', border: '1px solid #e5e7eb', borderRadius: 10, padding: 8, width: 300, background: '#fff', cursor: 'grab' } },
      a.thumb ? h('img', { src: a.thumb, alt: '', draggable: false, style: { width: 45, height: 80, objectFit: 'cover', borderRadius: 4, background: '#111827', flex: '0 0 45px' } })
        : h('div', { style: { width: 45, height: 80, borderRadius: 4, background: '#e5e7eb', flex: '0 0 45px' } }),
      h('div', { style: { flex: 1, minWidth: 0 } },
        h('input', { value: a.name, onChange: function (e) { var v = e.target.value; upd(function (n) { var x = (n.library || []).find(function (y) { return y.id === a.id; }); if (x) x.name = v; }); },
          style: Object.assign({}, inp, { width: '100%', boxSizing: 'border-box', fontWeight: 700, fontSize: 12 }) }),
        h('div', { style: { fontSize: 11, color: '#6b7280', marginTop: 3 } }, (a.type === 'video' ? 'MP4 · ' + (Math.round(a.dur * 10) / 10) + 's' : String(a.ext).replace('.', '').toUpperCase()) + ' · ' + (a.w ? a.w + 'x' + a.h + ' · ' : '') + tcnBytes(a.bytes)),
        h('div', { style: { fontSize: 11, marginTop: 2, color: ok ? '#166534' : '#b91c1c', fontWeight: 700 } }, ok ? 'Meets QMS specs' : a.issues.join('; ')),
        h('div', { style: { display: 'flex', gap: 10, marginTop: 2 } },
          h('button', { style: link, onClick: function () { download(a); }, title: tcnFile(tcn, a) + a.ext }, 'Download for QMS'),
          h('button', { style: Object.assign({}, link, { color: '#9ca3af' }), onClick: function () { removeAsset(a); } }, 'Remove'))));
  });
  var tray = h('div', { style: Object.assign({}, card, dropOn ? { outline: '2px dashed #EE1A42', outlineOffset: -4 } : {}),
      onDragOver: function (e) { if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) { e.preventDefault(); if (!dropOn) setDropOn(true); } },
      onDragLeave: function (e) { if (e.currentTarget === e.target) setDropOn(false); },
      onDrop: onDropFiles },
    h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: lib.length ? 10 : 0 } },
      h('span', { style: lab }, 'Creatives'),
      h('span', { style: { fontSize: 11, color: '#6b7280' } }, lib.length ? lib.length + ' uploaded. Drag one onto a slot below, or pick it from the slot’s list.' : 'Drop JPEG or MP4 files here (1080x1920 portrait, MP4 up to 10s), then drag them onto the slots below.'),
      busy ? h('span', { style: { fontSize: 11, color: '#92400e', fontWeight: 700 } }, 'Reading ' + busy + ' file' + (busy === 1 ? '' : 's') + '…') : null,
      h('button', { onClick: function () { if (fileRef.current) { fileRef.current.value = ''; fileRef.current.click(); } }, style: { marginLeft: 'auto', background: 'linear-gradient(90deg,#EE1A42,#c8123a)', color: '#fff', border: 'none', borderRadius: 9, padding: '7px 14px', fontSize: 12, fontWeight: 700, cursor: 'pointer' } }, '+ Upload files'),
      h('input', { ref: fileRef, type: 'file', multiple: true, accept: 'image/jpeg,image/png,video/mp4,.jpg,.jpeg,.png,.mp4', onChange: function (e) { addFiles(e.target.files); }, style: { display: 'none' } })),
    lib.length ? h('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } }, tiles) : null,
    lib.length ? h('div', { style: { fontSize: 11, color: '#9ca3af', marginTop: 8 } }, 'Files are kept on the computer you upload them from, so download them for QMS from there. Names, thumbnails and spec checks sync everywhere.') : null);

  // ---- slots ----
  function chip(x) {
    var a = tcnAsset(tcn, x);
    return a && a.thumb ? h('img', { src: a.thumb, alt: '', style: { width: 18, height: 32, objectFit: 'cover', borderRadius: 2, flex: '0 0 18px' } }) : h('div', { style: { width: 18, height: 32, borderRadius: 2, background: '#e5e7eb', flex: '0 0 18px' } });
  }
  function RotCell(o) {
    var entries = o.entries, inherited = o.inherited;
    var dropProps = {
      onDragOver: function (e) { var t = e.dataTransfer && e.dataTransfer.types; if (t && Array.prototype.indexOf.call(t, 'text/plain') >= 0) { e.preventDefault(); e.currentTarget.style.outline = '2px dashed #EE1A42'; } },
      onDragLeave: function (e) { e.currentTarget.style.outline = 'none'; },
      onDrop: function (e) { e.currentTarget.style.outline = 'none'; var v = e.dataTransfer.getData('text/plain'); if (v.indexOf('tcn:') === 0) { e.preventDefault(); o.onChange([{ id: v.slice(4), s: 100 }]); } },
      style: { minHeight: 34, borderRadius: 6, padding: 2 }
    };
    if (entries == null && inherited) {
      var inh = inherited.filter(function (x) { return x.id || String(x.c || '').trim(); });
      return h('div', dropProps,
        h('div', { style: { display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', opacity: 0.55 } }, inh.length ? inh.map(function (x, i) {
          var a = tcnAsset(tcn, x);
          return h('span', { key: i, style: { display: 'inline-flex', gap: 4, alignItems: 'center', fontSize: 11 } }, chip(x), (a ? a.name : x.c || 'Removed') + (inh.length > 1 ? ' ' + x.s + '%' : ''));
        }) : h('span', { style: { fontSize: 11, color: '#9ca3af' } }, '–')),
        h('button', { style: link, onClick: function () { o.onChange(inh.length ? JSON.parse(JSON.stringify(inh)) : [{ id: '', s: 100 }]); } }, 'change for ' + o.mkt));
    }
    var list = entries && entries.length ? entries : [{ id: '', s: 100 }];
    var total = list.reduce(function (t, x) { return t + (parseFloat(x.s) || 0); }, 0);
    return h('div', dropProps,
      list.map(function (x, i) {
        var a = tcnAsset(tcn, x), legacy = !a && (x.c || x.id);
        return h('div', { key: i, style: { display: 'flex', gap: 4, alignItems: 'center', marginBottom: 3 } },
          chip(x),
          h('select', { value: a ? a.id : '', onChange: function (e) { var l = JSON.parse(JSON.stringify(list)); l[i] = { id: e.target.value, s: l[i].s }; o.onChange(l); },
            style: Object.assign({}, inp, { width: 140, borderColor: legacy ? '#fca5a5' : '#d1d5db' }) },
            [h('option', { key: '', value: '' }, legacy ? '⚠ ' + (x.c ? x.c + ' (not uploaded)' : 'Removed creative') : (lib.length ? 'Choose creative' : 'Upload creatives first'))]
              .concat(lib.map(function (c) { return h('option', { key: c.id, value: c.id }, ((c.issues || []).length ? '⚠ ' : '') + c.name); }))),
          list.length > 1 ? h('input', { type: 'number', min: 0, max: 100, step: 5, value: x.s, onChange: function (e) { var l = JSON.parse(JSON.stringify(list)); l[i].s = e.target.value === '' ? '' : Number(e.target.value); o.onChange(l); }, style: Object.assign({}, inp, { width: 46 }) }) : null,
          list.length > 1 ? h('span', { style: { fontSize: 11, color: '#6b7280' } }, '%') : null,
          list.length > 1 ? h('button', { style: Object.assign({}, link, { color: '#9ca3af' }), title: 'Remove', onClick: function () { var l = list.filter(function (_, j) { return j !== i; }); if (l.length === 1) l[0].s = 100; o.onChange(l); } }, '×') : null);
      }),
      h('div', { style: { display: 'flex', gap: 10, alignItems: 'center' } },
        h('button', { style: link, onClick: function () { var l = JSON.parse(JSON.stringify(list)).concat([{ id: '', s: 0 }]); var sp = evenSplit(l.length); l.forEach(function (y, j) { y.s = sp[j]; }); o.onChange(l); } }, '+ split'),
        o.mkt !== 'ALL' ? h('button', { style: Object.assign({}, link, { color: '#6b7280' }), onClick: function () { o.onChange(null); } }, '↺ same as all') : null,
        list.length > 1 && total !== 100 ? h('span', { style: { fontSize: 11, color: '#b91c1c', fontWeight: 700 } }, total + '%') : null));
  }

  // header
  var header = h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap' } },
    h('span', { style: { fontSize: 13, fontWeight: 600 } }, 'Week commencing'),
    h('button', { onClick: function () { setWk(tcnAddDays(wk, -7)); }, style: Object.assign({}, inp, { cursor: 'pointer' }) }, '‹'),
    h('input', { type: 'date', value: wk, onChange: function (e) { if (e.target.value) setWk(tcnMonday(e.target.value)); }, style: Object.assign({}, inp, { padding: '5px 8px', fontSize: 13 }) }),
    h('button', { onClick: function () { setWk(tcnAddDays(wk, 7)); }, style: Object.assign({}, inp, { cursor: 'pointer' }) }, '›'),
    h('span', { style: { fontSize: 11, color: '#6b7280' } }, 'Mon ' + tcnFmt(wk) + ' – Sun ' + tcnFmt(tcnAddDays(wk, 6)) + ' · artwork & MI due Mon ' + tcnFmt(tcnAddDays(wk, -7), true)),
    h('button', { onClick: function () { tcnExport(tcn, wk, getXLSX(), zap); }, style: { marginLeft: 'auto', background: '#1d6f42', color: '#fff', border: 'none', borderRadius: 9, padding: '8px 16px', fontSize: 13, fontWeight: 800, cursor: 'pointer' } }, '↓ Export 7-Eleven MI'));

  // settings: windows + markets + campaign number
  var times = []; for (var hh = 0; hh <= 24; hh++) { ['00', '30'].forEach(function (mm) { if (hh === 24 && mm === '30') return; times.push(('0' + hh).slice(-2) + ':' + mm); }); }
  var settings = h('div', { style: card },
    h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' } },
      h('span', { style: lab }, 'Time windows'),
      h('span', { style: { fontSize: 12, color: '#374151' } }, tcnWindowsSorted(tcn).map(function (w) { return tcnDaysLabel(w.days) + ' ' + tcnWinLabel(w); }).join(' · ')),
      h('span', { style: Object.assign({}, lab, { marginLeft: 12 }) }, 'Markets'),
      h('span', { style: { fontSize: 12, color: '#374151' } }, tcn.markets.join(' · ')),
      h('button', { onClick: function () { setShowSet(!showSet); }, style: Object.assign({}, link, { marginLeft: 'auto', fontSize: 12 }) }, showSet ? 'Done' : 'Edit windows & markets')),
    showSet ? h('div', { style: { marginTop: 12, borderTop: '1px solid #f1f5f9', paddingTop: 12 } },
      tcn.windows.map(function (w, wi) {
        return h('div', { key: w.id, style: { display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6, flexWrap: 'wrap' } },
          TCN_DAYS.map(function (dl, di) {
            var on = w.days.indexOf(di) >= 0;
            return h('button', { key: dl, onClick: function () { upd(function (n) { var ww = n.windows[wi]; ww.days = on ? ww.days.filter(function (x) { return x !== di; }) : ww.days.concat([di]).sort(); }); },
              style: { border: '1px solid ' + (on ? '#EE1A42' : '#d1d5db'), background: on ? '#EE1A42' : '#fff', color: on ? '#fff' : '#374151', borderRadius: 14, padding: '3px 9px', fontSize: 11, fontWeight: 700, cursor: 'pointer' } }, dl);
          }),
          h('select', { value: w.from, onChange: function (e) { var v = e.target.value; upd(function (n) { n.windows[wi].from = v; }); }, style: inp }, times.filter(function (t) { return t !== '24:00'; }).map(function (t) { return h('option', { key: t, value: t }, tcnTime(t)); })),
          h('span', { style: { fontSize: 12 } }, 'to'),
          h('select', { value: w.to, onChange: function (e) { var v = e.target.value; upd(function (n) { n.windows[wi].to = v; }); }, style: inp }, times.filter(function (t) { return t !== '00:00'; }).map(function (t) { return h('option', { key: t, value: t }, tcnTime(t)); })),
          h('button', { onClick: function () { upd(function (n) { n.windows.splice(wi, 1); }); }, style: Object.assign({}, link, { color: '#9ca3af' }) }, 'remove'));
      }),
      h('button', { onClick: function () { upd(function (n) { n.windows.push({ id: 'w' + Date.now().toString(36), days: [], from: '18:00', to: '22:00' }); }); }, style: link }, '+ Add window'),
      h('div', { style: { display: 'flex', gap: 6, alignItems: 'center', marginTop: 10, flexWrap: 'wrap' } },
        h('span', { style: { fontSize: 12, color: '#374151', marginRight: 4 } }, 'Markets in the buy:'),
        LF_STATES.map(function (m) {
          var on = tcn.markets.indexOf(m) >= 0;
          return h('button', { key: m, onClick: function () { upd(function (n) { n.markets = on ? n.markets.filter(function (x) { return x !== m; }) : LF_STATES.filter(function (x) { return x === m || n.markets.indexOf(x) >= 0; }); }); },
            style: { border: '1px solid ' + (on ? '#111827' : '#d1d5db'), background: on ? '#111827' : '#fff', color: on ? '#fff' : '#374151', borderRadius: 14, padding: '3px 9px', fontSize: 11, fontWeight: 700, cursor: 'pointer' } }, m);
        }),
        h('span', { style: { fontSize: 12, color: '#374151', marginLeft: 16 } }, 'QMS campaign #'),
        h('input', { value: tcn.qmsId || '', placeholder: 'for file names', onChange: function (e) { var v = e.target.value.replace(/[^0-9]/g, ''); upd(function (n) { n.qmsId = v; }); }, style: Object.assign({}, inp, { width: 110 }) })),
      h('div', { style: { fontSize: 11, color: '#9ca3af', marginTop: 8 } }, 'Window changes apply to every week. Untick a day to take a window off it.')) : null);

  // day tabs
  var dayTabs = h('div', { style: { display: 'flex', borderBottom: '2px solid #e5e7eb', marginBottom: 12, flexWrap: 'wrap', alignItems: 'flex-end' } },
    TCN_DAYS.map(function (dl, di) {
      var sel = day === di, has = tcn.windows.some(function (w) { return w.days.indexOf(di) >= 0; });
      return h('button', { key: dl, onClick: function () { setDay(di); }, style: { padding: '6px 12px', border: 'none', background: 'none', cursor: 'pointer', fontSize: 12, fontWeight: sel ? 700 : 400, color: sel ? '#EE1A42' : has ? '#374151' : '#cbd5e1', borderBottom: sel ? '2px solid #EE1A42' : '2px solid transparent', marginBottom: -2, lineHeight: 1.3 } },
        dl, h('br'), h('span', { style: { fontSize: 10, color: '#6b7280' } }, tcnFmt(tcnAddDays(wk, di))));
    }),
    h('span', { style: { marginLeft: 'auto', display: 'inline-flex', gap: 6, alignItems: 'center', paddingBottom: 6 } },
      h('span', { style: { fontSize: 11, color: '#9ca3af' } }, 'Copy ' + TCN_DAYS[day] + ' to:'),
      h('select', { value: '', onChange: function (e) {
          var v = e.target.value; if (!v) return;
          copyDay(day, v === 'wkdays' ? [0, 1, 2, 3, 4] : v === 'all' ? [0, 1, 2, 3, 4, 5, 6] : v === 'wkend' ? [5, 6] : [parseInt(v, 10)]);
          e.target.value = '';
        }, style: inp },
        [h('option', { key: '', value: '' }, '— choose —'), h('option', { key: 'wkdays', value: 'wkdays' }, 'Mon–Fri'), h('option', { key: 'wkend', value: 'wkend' }, 'Sat–Sun'), h('option', { key: 'all', value: 'all' }, 'every day')]
          .concat(TCN_DAYS.map(function (dl, di) { return di === day ? null : h('option', { key: dl, value: String(di) }, dl); })))));

  var dayWins = tcnWindowsSorted(tcn).filter(function (w) { return w.days.indexOf(day) >= 0; });
  var editor = h('div', { style: card },
    h('div', { style: Object.assign({}, lab, { marginBottom: 4 }) }, TCN_DAYS[day] + ' ' + tcnFmt(tcnAddDays(wk, day), true)),
    h('div', { style: { fontSize: 11, color: '#6b7280', marginBottom: 10 } }, 'Drag a creative onto All markets, or onto a state that runs something different. Use + split to run two creatives in one window.'),
    dayWins.length ? h('div', { style: { overflowX: 'auto' } }, h('table', { style: { borderCollapse: 'collapse', width: '100%' } },
      h('thead', null, h('tr', null, h('th', { style: th }, 'Window'), h('th', { style: th }, 'All markets'), tcn.markets.map(function (m) { return h('th', { key: m, style: th }, m); }))),
      h('tbody', null, dayWins.map(function (w) {
        var cell = tcnCell(tcn, wk, day, w.id);
        return h('tr', { key: w.id },
          h('td', { style: Object.assign({}, td, { fontWeight: 800, whiteSpace: 'nowrap' }) }, tcnWinLabel(w)),
          h('td', { style: Object.assign({}, td, { background: '#fafafa' }) }, RotCell({ mkt: 'ALL', entries: cell.ALL || [], onChange: function (l) { setCell(day, w.id, 'ALL', l); } })),
          tcn.markets.map(function (m) {
            return h('td', { key: m, style: td }, RotCell({ mkt: m, entries: cell[m] || null, inherited: cell.ALL || [], onChange: function (l) { setCell(day, w.id, m, l); } }));
          }));
      })))) : h('div', { style: { fontSize: 12, color: '#6b7280' } }, '7-Eleven doesn’t run on ' + TCN_DAYS[day] + '. Add a window under Edit windows & markets.'));

  // preview of what QMS receives
  var res = tcnColumns(tcn, wk);
  var rounded = res.cols.map(function (c) { return tcnRound(c.rot); });
  var keys = [];
  res.cols.forEach(function (c) { Object.keys(c.rot).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); });
  var probs = keys.map(function (k) { return tcnInfo(tcn, k).problem; }).filter(Boolean);
  var preview = h('div', { style: card },
    h('div', { style: { display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 8, flexWrap: 'wrap' } },
      h('span', { style: lab }, 'What QMS gets for the week'),
      h('span', { style: { fontSize: 11, color: '#6b7280' } }, res.cols.length + (res.cols.length === 1 ? ' column' : ' columns'))),
    res.gaps.length || probs.length ? h('div', { style: { fontSize: 12, color: '#92400e', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 8, padding: '6px 10px', marginBottom: 8 } },
      res.gaps.length ? h('div', null, 'No creative yet: ' + res.gaps.join(' · ')) : null, probs.length ? h('div', null, 'Check: ' + probs.join(' · ')) : null) : null,
    res.cols.length ? h('div', { style: { overflowX: 'auto' } }, h('table', { style: { borderCollapse: 'collapse' } },
      h('thead', null,
        h('tr', null, h('th', { style: th }, 'Creative'), res.cols.map(function (c, i) {
          var same = i > 0 && res.cols[i - 1].win.id === c.win.id;
          return h('th', { key: i, style: Object.assign({}, th, { background: '#4b5563', color: '#fff', textAlign: 'center', borderLeft: same ? 'none' : '2px solid #fff' }) }, same ? '' : c.time);
        })),
        h('tr', null, h('th', { style: th }, ''), res.cols.map(function (c, i) {
          return h('th', { key: i, style: Object.assign({}, th, { textAlign: 'center', whiteSpace: 'normal', minWidth: 90 }) }, c.dayLabel, c.all ? null : h('div', { style: { fontWeight: 600, color: '#6b7280' } }, c.marketLabel));
        }))),
      h('tbody', null, keys.map(function (k) {
        var info = tcnInfo(tcn, k);
        return h('tr', { key: k }, h('td', { style: Object.assign({}, td, { whiteSpace: 'nowrap' }) },
          h('div', { style: { display: 'flex', gap: 8, alignItems: 'center' } },
            info.asset && info.asset.thumb ? h('img', { src: info.asset.thumb, alt: '', style: { width: 18, height: 32, objectFit: 'cover', borderRadius: 2 } }) : null,
            h('div', null, h('div', { style: { fontWeight: 700, color: info.asset ? '#111827' : '#b91c1c' } }, info.name), h('div', { style: { fontFamily: 'ui-monospace,Menlo,monospace', fontSize: 10, color: '#6b7280' } }, info.file)))),
          rounded.map(function (r, i) { return h('td', { key: i, style: Object.assign({}, td, { textAlign: 'center', fontWeight: r[k] != null ? 800 : 400, color: r[k] != null ? '#111827' : '#d1d5db' }) }, r[k] != null ? r[k] + '%' : '–'); }));
      })))) : h('div', { style: { fontSize: 12, color: '#6b7280' } }, 'Nothing planned for this week yet.'));

  return h('div', null, header, settings, tray, dayTabs, editor, preview);
}

// ---- SEN radio: NFL 2026-27 partnership ----
// Built from SEN's signed media plan (7 Sep 2026). SEN's plan labels its weeks with 2025's Monday dates
// (8 Sep, 15 Sep...), one day late for 2026; the weeks here are the real 2026 Mondays, which still line up
// with the game weeks (week 1 is the Melbourne game on Fri 11 Sep, the Super Bowl is the week of 8 Feb).
var SEN_WEEKS_FROM = '2026-09-07';
var SEN_GAME_WEEKS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', 'WC', 'DIV', 'CON', '', 'SB', '', ''];
var SEN_WEEKLY = (function () { var w = {}; for (var i = 0; i < 21; i++) w[i] = 1; w[22] = 1; return w; })();
function senEvery(n) { var o = {}; Object.keys(SEN_WEEKLY).forEach(function (k) { o[k] = n; }); return o; }
var SEN_PLAN = {
  title: 'SEN x PointsBet NFL 2026–27',
  investment: 36000, casualValue: 297370,
  programs: [
    { id: 'news', name: 'NFL Melbourne game update in news', when: 'Friday 11 September', stations: '20 SEN stations across VIC, NSW, SA, TAS, WA, QLD and NT, plus streaming',
      ents: [{ id: 'news_mention', name: 'Brand mention in news', len: '4 words', type: 'words', limit: 4, qty: { 0: 6 } }] },
    { id: 'captains', name: 'The Captains Run with Sam Edmund', when: 'Friday 9am–midday AEST (Goldfields 10am–midday)', stations: 'SEN 1116 Melbourne, Goulburn Valley 1260, SEN SA 1629 (Adelaide, Mt Gambier), SEN Tassie 1629, SEN Top End 1611, Goldfields 1611, plus streaming',
      ents: [
        { id: 'cap_credit', name: 'Arryn Siposs segment: product credit', len: '8 words', type: 'words', limit: 8, qty: senEvery(1) },
        { id: 'cap_segment', name: 'Arryn Siposs segment', len: '3 min', type: 'brief', qty: senEvery(1) },
        { id: 'cap_ext', name: 'Arryn Siposs segment: extended product credit', len: '16 words', type: 'words', limit: 16, qty: senEvery(1) }] },
    { id: 'fivefor25', name: '5 for $25 / StatMate commercials', when: 'Fri, Mon, Tue 9–11am', stations: 'SEN 1116 Melbourne, SEN Track 1593, RSN 927',
      ents: [{ id: 'fivefor25_spots', name: 'Recorded commercials', len: '15s', type: 'spots', dur: '15', qty: senEvery(3) }] },
    { id: 'bmad', name: 'BMAD', when: 'Fri–Sun', stations: 'SEN Track 1593, RSN 927',
      ents: [{ id: 'bmad_spots', name: 'Recorded commercials', len: '15s', type: 'spots', dur: '15', qty: senEvery(3) }] },
    { id: 'upd_mt', name: 'PointsBet Update', when: 'Mon–Thu 9am–12pm', stations: 'SEN 1116 Melbourne',
      ents: [{ id: 'upd_mt', name: 'Pre-recorded PointsBet Update', len: '60s', type: 'update', dur: '60', qty: { 0: 2, 1: 2, 2: 2, 3: 2 } }] },
    { id: 'upd_fri', name: 'PointsBet Update', when: 'Friday 9–10am', stations: 'SEN 1116 Melbourne',
      ents: [{ id: 'upd_fri', name: 'Pre-recorded or live PointsBet Update', len: '60s', type: 'update', dur: '60', qty: senEvery(1) }] },
    { id: 'digital', name: 'Digital', when: 'Weekly', stations: 'SEN Instagram',
      ents: [{ id: 'insta', name: 'Instagram story share', len: 'Story', type: 'note', qty: senEvery(1) }] },
    { id: 'sportsday', name: 'SportsDay VIC', when: 'Monday 5:30–7:30pm', stations: 'SEN 1116 Melbourne',
      ents: [{ id: 'sportsday_spots', name: 'In-show commercials', len: '15s', type: 'spots', dur: '15', qty: { 2: 3 } }] },
    { id: 'bmadc', name: 'BMAD commercials', when: 'Sun & Mon 5am–7pm', stations: 'SEN 1116 Melbourne',
      ents: [{ id: 'bmadc_spots', name: 'Commercials', len: '15s', type: 'spots', dur: '15', qty: { 1: 8, 2: 8 } }] },
    { id: 'invites', name: 'NFL Melbourne game invites', when: 'Friday 11 September', stations: '',
      ents: [{ id: 'invites', name: 'Game invites (invite only)', len: '', type: 'info', qty: { 0: 3 } }] }
  ]
};
function senAddDays(iso, n) { var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function senMonday(iso) { var d = new Date(iso + 'T00:00:00Z'); var wd = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - wd); return d.toISOString().slice(0, 10); }
function senWeekIndex(wk) { return Math.round((Date.parse(wk + 'T00:00:00Z') - Date.parse(SEN_WEEKS_FROM + 'T00:00:00Z')) / 604800000); }
function senWeekISO(i) { return senAddDays(SEN_WEEKS_FROM, i * 7); }
function senGameWeek(i) { var g = SEN_GAME_WEEKS[i]; return g == null ? '' : g; }
function senGameLabel(i) {
  var g = senGameWeek(i);
  if (!g) return i >= 0 && i < SEN_GAME_WEEKS.length ? 'no SEN bookings' : 'outside the plan';
  return { WC: 'Wild Card', DIV: 'Divisional', CON: 'Conference', SB: 'Super Bowl' }[g] || 'Week ' + g;
}
// Entitlements running in a week, in plan order, with their quantity.
// Only the commercials need material from us; the reads, segments, updates and social in the plan are
// SEN's to produce, so they're kept in SEN_PLAN for reference but left out of the tab and the MI.
function senRunning(wk) {
  var i = senWeekIndex(wk), out = [];
  SEN_PLAN.programs.forEach(function (p) {
    p.ents.forEach(function (e) { var q = e.qty[i]; if (q && e.type === 'spots') out.push({ prog: p, ent: e, qty: q }); });
  });
  return out;
}
function senWords(t) { return String(t || '').trim() ? String(t).trim().split(/\s+/).length : 0; }
// Keys are tied to the Creative Library: a pick stores the creative's id (older picks stored the key
// number, which is matched once). A pick only counts if the creative is still in the Library, ticked for
// SEN, the right length for the slot and on air that week.
function senCreative(creatives, x) {
  if (!x) return null;
  var list = creatives || [];
  if (x.id != null && x.id !== '') return list.find(function (c) { return String(c.id) === String(x.id); }) || null;
  var k = String(x.k || '').trim().toUpperCase();
  return k ? list.find(function (c) { return String(c.keyNumber || '').trim().toUpperCase() === k; }) || null : null;
}
function senProblem(c, ent, wk) {
  if (!c) return 'not in the Creative Library';
  if (!(c.nets && c.nets.sen)) return 'not ticked for SEN in the Library';
  if (ent.dur && String(c.dur) !== String(ent.dur)) return 'is a :' + c.dur + ', this slot is :' + ent.dur;
  var end = senAddDays(wk, 6);
  if (c.air && c.air > end) return 'not on air until ' + c.air.split('-').reverse().join('/');
  if (c.end && c.end < wk) return 'expired ' + c.end.split('-').reverse().join('/');
  return '';
}
function senPicks(m) { return ((m || {}).keys || []).filter(function (x) { return (x.id != null && x.id !== '') || String(x.k || '').trim(); }); }
function senHasMaterial(ent, m, wk, creatives) {
  if (!m) return false;
  var keyed = ent.type === 'spots' || (ent.type === 'update' && m.mode !== 'live');
  if (keyed) {
    var picks = senPicks(m);
    if (!creatives) return picks.length > 0;
    return picks.length > 0 && picks.every(function (x) { return !senProblem(senCreative(creatives, x), ent, wk); });
  }
  return !!String(m.text || '').trim();
}
// Week status for the season strip: 'none' (nothing to supply), 'todo', 'part' or 'done'.
function senStatus(sen, wk, creatives) {
  var run = senRunning(wk).filter(function (r) { return r.ent.type !== 'info'; });
  if (!run.length) return 'none';
  var mat = (((sen || {}).weeks || {})[wk] || {}).mat || {};
  var have = run.filter(function (r) { return senHasMaterial(r.ent, mat[r.ent.id], wk, creatives); }).length;
  return have === 0 ? 'todo' : have === run.length ? 'done' : 'part';
}
// A week with nothing entered starts from the most recent earlier week.
function senCarry(sen, wk) {
  var weeks = (sen || {}).weeks || {};
  if (weeks[wk]) return null;
  var prev = Object.keys(weeks).filter(function (k) { return k < wk; }).sort();
  if (!prev.length) return null;
  var src = weeks[prev[prev.length - 1]] || {};
  return { mat: JSON.parse(JSON.stringify(src.mat || {})), note: '' };
}

function senFmt(iso, yr) { if (!iso) return ''; var p = iso.split('-'); return p[2] + '/' + p[1] + (yr ? '/' + p[0] : ''); }
// Picks with their Library creative and share (rounded to 5, adding to 100).
function senShares(m, creatives) {
  var picks = senPicks(m), byKey = {}, rot = {};
  picks.forEach(function (x) {
    var c = senCreative(creatives, x), key = c ? 'id' + c.id : 'k' + String(x.k || x.id);
    if (!byKey[key]) byKey[key] = { c: c, x: x };
    rot[key] = (rot[key] || 0) + (picks.length > 1 ? (parseFloat(x.s) || 0) : 100);
  });
  var r = Object.keys(rot).length > 1 ? usRound5(rot, function (k) { return k; }) : rot;
  return Object.keys(r).map(function (k) { return { c: byKey[k].c, x: byKey[k].x, s: parseFloat(r[k]) }; });
}

// SEN MI for one week: every entitlement running, with its key(s) and share or the wording to read.
function senExport(sen, wk, creatives, XLSX, zap) {
  try {
    var run = senRunning(wk).filter(function (r) { return r.ent.type !== 'info'; });
    if (!run.length) { zap('⚠ Nothing in the SEN plan for wc ' + senFmt(wk)); return; }
    var hasStyles = XLSX !== XLSX_NPM;
    var INK = '1F2937', MID = '4B5563', PAPER = 'F3F4F6', LINE = 'D1D5DB';
    var thin = { style: 'thin', color: { rgb: LINE } }, box = { top: thin, bottom: thin, left: thin, right: thin };
    var i = senWeekIndex(wk), wkData = ((sen || {}).weeks || {})[wk] || {}, mat = wkData.mat || {};
    var rows = [], merges = [], missing = [], problems = [];
    var T = function (v, o) { return Object.assign({ v: v }, o || {}); };
    rows.push([T('SEN Material Instructions ' + String.fromCharCode(8212) + ' WC ' + senFmt(wk, true) + ' (NFL ' + senGameLabel(i) + ')', { b: true })]);
    rows.push([T(SEN_PLAN.title + ' · Mon ' + senFmt(wk) + ' – Sun ' + senFmt(senAddDays(wk, 6)))]);
    rows.push([]);
    rows.push(['PROGRAM', 'WHEN', 'STATIONS', 'ENTITLEMENT', 'LENGTH', 'QTY', 'KEY / WORDING', 'SHARE'].map(function (t) { return T(t, { b: true, fill: PAPER, box: true }); }));
    var progRows = [];
    run.forEach(function (r) {
      var e = r.ent, m = mat[e.id] || {}, lines = [];
      if (e.type === 'spots' || (e.type === 'update' && m.mode !== 'live')) {
        senShares(m, creatives).forEach(function (p) {
          var prob = senProblem(p.c, e, wk), label = p.c ? p.c.keyNumber + ' (' + p.c.title + ')' : String(p.x.k || 'Unknown key');
          if (prob) problems.push(label + ' ' + prob);
          lines.push([T(label + (prob ? ' – ' + prob : ''), { b: true, box: true, wrap: true, color: prob ? 'C00000' : undefined }), T(p.s + '%', { b: true, box: true, align: 'center' })]);
        });
      } else if (e.type === 'update') {
        if (String(m.text || '').trim()) lines.push([T('Live read: ' + m.text.trim(), { box: true, wrap: true }), T('', { box: true })]);
      } else if (String(m.text || '').trim()) {
        var txt = m.text.trim() + (e.type === 'words' ? ' (' + senWords(m.text) + ' words)' : '');
        lines.push([T(txt, { box: true, wrap: true }), T('', { box: true })]);
      }
      if (!lines.length) { missing.push(r.prog.name + ': ' + e.name); lines.push([T('TBC', { b: true, color: 'C00000', box: true }), T('', { box: true })]); }
      var first = rows.length, last = progRows[progRows.length - 1], sameProg = last && last.id === r.prog.id;
      lines.forEach(function (ln, li) {
        var progCells = li === 0 && !sameProg ? [T(r.prog.name, { b: true, box: true, wrap: true }), T(r.prog.when, { box: true, wrap: true }), T(r.prog.stations, { box: true, wrap: true })]
          : [T('', { box: true }), T('', { box: true }), T('', { box: true })];
        var entCells = li === 0 ? [T(e.name, { box: true, wrap: true }), T(e.len, { box: true, align: 'center' }), T(r.qty, { box: true, align: 'center' })]
          : [T('', { box: true }), T('', { box: true }), T('', { box: true })];
        rows.push(progCells.concat(entCells, ln));
      });
      if (lines.length > 1) for (var c = 3; c < 6; c++) merges.push({ s: { r: first, c: c }, e: { r: first + lines.length - 1, c: c } });
      if (sameProg) last.end = rows.length - 1; else progRows.push({ id: r.prog.id, start: first, end: rows.length - 1 });
    });
    // a program's name, times and stations span all its entitlement rows
    progRows.forEach(function (g) { if (g.end > g.start) for (var c = 0; c < 3; c++) merges.push({ s: { r: g.start, c: c }, e: { r: g.end, c: c } }); });
    if (String(wkData.note || '').trim()) { rows.push([]); rows.push([T('Notes', { b: true }), T(wkData.note.trim(), { wrap: true })]); merges.push({ s: { r: rows.length - 1, c: 1 }, e: { r: rows.length - 1, c: 7 } }); }
    var ws = XLSX.utils.aoa_to_sheet(rows.map(function (r) { return r.map(function (c) { return c && typeof c === 'object' ? (c.v == null ? '' : c.v) : (c == null ? '' : c); }); }));
    rows.forEach(function (r, ri) {
      r.forEach(function (c, ci) {
        var a = XLSX.utils.encode_cell({ r: ri, c: ci });
        if (!ws[a]) ws[a] = { t: 's', v: '' };
        var o = c && typeof c === 'object' ? c : {};
        if (hasStyles) ws[a].s = { font: { name: 'Calibri', sz: 11, bold: !!o.b, color: { rgb: o.color || INK } }, fill: o.fill ? { patternType: 'solid', fgColor: { rgb: o.fill } } : undefined, border: o.box ? box : undefined, alignment: { vertical: 'top', horizontal: o.align, wrapText: !!o.wrap } };
      });
    });
    ws['!cols'] = [30, 24, 40, 30, 9, 6, 52, 8].map(function (w) { return { wch: w }; });
    ws['!merges'] = merges;
    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'SEN MI');
    var name = 'SEN MI WC' + wk + '.xlsx';
    var out = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    var url = URL.createObjectURL(new Blob([out], { type: 'application/octet-stream' }));
    var a2 = document.createElement('a'); a2.href = url; a2.download = name;
    document.body.appendChild(a2); a2.click(); document.body.removeChild(a2);
    setTimeout(function () { URL.revokeObjectURL(url); }, 150);
    var warn = [];
    if (missing.length) warn.push('still TBC: ' + missing.join('; '));
    if (problems.length) warn.push('check: ' + problems.join('; '));
    zap(warn.length ? '✓ SEN MI exported · ⚠ ' + warn.join(' · ') : '✓ SEN MI exported');
  } catch (e) { zap('⚠ Export failed: ' + (e && e.message ? e.message : e)); }
}

function SENTab(props) {
  var h = React.createElement;
  var sen = props.sen || { weeks: {} }, setSen = props.setSen, creatives = props.creatives || [], zap = props.zap, getXLSX = props.getXLSX;
  var t = new Date(), todayISO = t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2);
  var stWk = React.useState(senAddDays(senMonday(todayISO), 7)), wk = stWk[0], setWk = stWk[1];
  var nWeeks = Object.keys(sen.weeks || {}).length;
  React.useEffect(function () {
    var c = senCarry(sen, wk);
    if (c && senRunning(wk).length) setSen(function (p) { var w = Object.assign({}, (p || {}).weeks || {}); if (w[wk]) return p; w[wk] = c; return Object.assign({}, p, { weeks: w }); });
  }, [wk, nWeeks]);
  var card = { background: '#fff', borderRadius: 12, padding: '14px 16px', marginBottom: 14, boxShadow: '0 1px 4px rgba(17,24,39,.07)' };
  var lab = { fontSize: 11, fontWeight: 800, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '.05em' };
  var inp = { border: '1px solid #d1d5db', borderRadius: 6, padding: '4px 7px', fontSize: 12, fontFamily: 'inherit' };
  var link = { border: 'none', background: 'none', color: '#2563eb', fontSize: 11, cursor: 'pointer', padding: '2px 0' };
  var idx = senWeekIndex(wk), run = senRunning(wk);
  var wkData = (sen.weeks || {})[wk] || {}, mat = wkData.mat || {};

  function upd(fn) { setSen(function (p) { var n = JSON.parse(JSON.stringify(p || { weeks: {} })); n.weeks = n.weeks || {}; n.weeks[wk] = n.weeks[wk] || { mat: {}, note: '' }; n.weeks[wk].mat = n.weeks[wk].mat || {}; fn(n.weeks[wk]); return n; }); }
  function setMat(id, m) { upd(function (w) { w.mat[id] = m; }); }
  function evenSplit(n) { var out = [], base = Math.floor(100 / n / 5) * 5; for (var i = 0; i < n; i++) out.push(base); out[0] += 100 - base * n; return out; }

  // Choices for a slot: Library creatives ticked for SEN, the slot's length and on air during the week.
  function eligible(ent) {
    return creatives.filter(function (c) { return !senProblem(c, ent, wk); })
      .sort(function (a, b) { return String(a.keyNumber).localeCompare(String(b.keyNumber)); });
  }
  function keysEditor(ent, m, onChange) {
    var opts = eligible(ent);
    var list = m.keys && m.keys.length ? m.keys : [{ id: '', s: 100 }];
    var total = list.reduce(function (s, x) { return s + (parseFloat(x.s) || 0); }, 0);
    var wkEnd = senAddDays(wk, 6);
    if (!opts.length && !senPicks(m).length) {
      return h('div', { style: { fontSize: 12, color: '#92400e', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 8, padding: '8px 10px' } },
        'No :' + ent.dur + ' creatives ticked for SEN are on air this week. ',
        props.setTab ? h('button', { style: Object.assign({}, link, { fontSize: 12 }), onClick: function () { props.setTab('library'); } }, 'Open the Creative Library') : null);
    }
    return h('div', null,
      list.map(function (x, i) {
        var c = senCreative(creatives, x), prob = (x.id || x.k) ? senProblem(c, ent, wk) : '';
        var val = c ? String(c.id) : '';
        var choices = opts.slice();
        if (c && choices.indexOf(c) < 0) choices.unshift(c);
        return h('div', { key: i, style: { display: 'flex', gap: 6, alignItems: 'center', marginBottom: 4, flexWrap: 'wrap' } },
          h('select', { value: val, onChange: function (e) { var l = JSON.parse(JSON.stringify(list)); l[i] = { id: e.target.value, s: l[i].s }; onChange(Object.assign({}, m, { keys: l })); },
            style: Object.assign({}, inp, { minWidth: 300, maxWidth: 420, borderColor: prob ? '#fca5a5' : '#d1d5db' }) },
            [h('option', { key: '', value: '' }, 'Choose a :' + ent.dur + ' SEN creative')].concat(choices.map(function (o) {
              var p = senProblem(o, ent, wk);
              return h('option', { key: o.id, value: String(o.id) }, (p ? '⚠ ' : '') + o.keyNumber + ' · ' + o.title);
            }))),
          list.length > 1 ? h('input', { type: 'number', min: 0, max: 100, step: 5, value: x.s, onChange: function (e) { var l = JSON.parse(JSON.stringify(list)); l[i].s = e.target.value === '' ? '' : Number(e.target.value); onChange(Object.assign({}, m, { keys: l })); }, style: Object.assign({}, inp, { width: 50 }) }) : null,
          list.length > 1 ? h('span', { style: { fontSize: 11, color: '#6b7280' } }, '%') : null,
          prob ? h('span', { style: { fontSize: 11, color: '#b91c1c', fontWeight: 700 } }, (c ? '' : String(x.k || 'This key') + ' ') + prob)
            : c && c.end && c.end < wkEnd ? h('span', { style: { fontSize: 11, color: '#92400e' } }, 'ends ' + senFmt(c.end)) : null,
          list.length > 1 ? h('button', { style: Object.assign({}, link, { color: '#9ca3af' }), onClick: function () { var l = list.filter(function (_, j) { return j !== i; }); if (l.length === 1) l[0].s = 100; onChange(Object.assign({}, m, { keys: l })); } }, '×') : null);
      }),
      h('div', { style: { display: 'flex', gap: 10, alignItems: 'center' } },
        h('button', { style: link, onClick: function () { var l = JSON.parse(JSON.stringify(list)).concat([{ id: '', s: 0 }]); var sp = evenSplit(l.length); l.forEach(function (y, j) { y.s = sp[j]; }); onChange(Object.assign({}, m, { keys: l })); } }, '+ add creative'),
        list.length > 1 && total !== 100 ? h('span', { style: { fontSize: 11, color: '#b91c1c', fontWeight: 700 } }, total + '%') : null));
  }
  function textEditor(m, onChange, placeholder, limit) {
    var n = senWords(m.text);
    return h('div', null,
      h('textarea', { value: m.text || '', placeholder: placeholder, rows: 2, onChange: function (e) { onChange(Object.assign({}, m, { text: e.target.value })); }, style: Object.assign({}, inp, { width: '100%', boxSizing: 'border-box', resize: 'vertical', lineHeight: 1.4 }) }),
      limit ? h('div', { style: { fontSize: 11, color: n > limit ? '#b91c1c' : '#6b7280', fontWeight: n > limit ? 700 : 400 } }, n + ' / ' + limit + ' words' + (n > limit ? ', too long' : '')) : null);
  }
  function editor(r) {
    var e = r.ent, m = mat[e.id] || {}, set = function (v) { setMat(e.id, v); };
    if (e.type === 'spots') return keysEditor(e, m, set);
    if (e.type === 'words') return textEditor(m, set, 'Wording to read, ' + e.limit + ' words max', e.limit);
    if (e.type === 'brief') return textEditor(m, set, 'Topic or brief for the segment');
    if (e.type === 'note') return h('input', { value: m.text || '', placeholder: 'Post or asset to share', onChange: function (ev) { set(Object.assign({}, m, { text: ev.target.value })); }, style: Object.assign({}, inp, { width: '100%', boxSizing: 'border-box' }) });
    if (e.type === 'update') {
      var mode = m.mode === 'live' ? 'live' : 'pre';
      return h('div', null,
        h('div', { style: { display: 'flex', gap: 6, marginBottom: 6 } }, [['pre', 'Pre-recorded'], ['live', 'Live read']].map(function (o) {
          var on = mode === o[0];
          return h('button', { key: o[0], onClick: function () { set(Object.assign({}, m, { mode: o[0] })); }, style: { border: '1px solid ' + (on ? '#111827' : '#d1d5db'), background: on ? '#111827' : '#fff', color: on ? '#fff' : '#374151', borderRadius: 14, padding: '3px 10px', fontSize: 11, fontWeight: 700, cursor: 'pointer' } }, o[1]);
        })),
        mode === 'pre' ? keysEditor(e, m, set) : textEditor(m, set, 'Script or talking points for the live read'));
    }
    return h('span', { style: { fontSize: 12, color: '#6b7280' } }, 'Nothing to supply');
  }

  // header
  var header = h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap' } },
    h('span', { style: { fontSize: 15, fontWeight: 800, color: '#111827' } }, 'SEN'),
    h('span', { style: { fontSize: 11, color: '#9ca3af' } }, SEN_PLAN.title + ' · $' + (SEN_PLAN.investment / 1000) + 'k for $' + Math.round(SEN_PLAN.casualValue / 1000) + 'k casual value'),
    h('span', { style: { marginLeft: 16, fontSize: 13, fontWeight: 600 } }, 'Week commencing'),
    h('button', { onClick: function () { setWk(senAddDays(wk, -7)); }, style: Object.assign({}, inp, { cursor: 'pointer' }) }, '‹'),
    h('input', { type: 'date', value: wk, onChange: function (e) { if (e.target.value) setWk(senMonday(e.target.value)); }, style: Object.assign({}, inp, { padding: '5px 8px', fontSize: 13 }) }),
    h('button', { onClick: function () { setWk(senAddDays(wk, 7)); }, style: Object.assign({}, inp, { cursor: 'pointer' }) }, '›'),
    h('span', { style: { fontSize: 12, fontWeight: 800, color: '#fff', background: '#111827', borderRadius: 12, padding: '3px 10px' } }, 'NFL ' + senGameLabel(idx)),
    h('button', { onClick: function () { senExport(sen, wk, creatives, getXLSX(), zap); }, style: { marginLeft: 'auto', background: '#1d6f42', color: '#fff', border: 'none', borderRadius: 9, padding: '8px 16px', fontSize: 13, fontWeight: 800, cursor: 'pointer' } }, '↓ Export SEN MI'));

  // season strip
  var fills = { done: ['#dcfce7', '#166534'], part: ['#fef3c7', '#92400e'], todo: ['#fff', '#374151'], none: ['#f3f4f6', '#9ca3af'] };
  var strip = h('div', { style: card },
    h('div', { style: { display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 8 } }, h('span', { style: lab }, 'Season'),
      h('span', { style: { fontSize: 11, color: '#6b7280' } }, 'Green: all material in. Amber: some missing. Click a week to open it.')),
    h('div', { style: { display: 'flex', gap: 4, flexWrap: 'wrap' } }, SEN_GAME_WEEKS.map(function (g, i) {
      var w = senWeekISO(i), st = senStatus(sen, w, creatives), f = fills[st], sel = w === wk, past = senAddDays(w, 6) < todayISO;
      return h('button', { key: w, onClick: function () { setWk(w); }, title: senGameLabel(i) + ' · wc ' + senFmt(w, true),
        style: { width: 44, padding: '4px 0', borderRadius: 7, cursor: 'pointer', border: sel ? '2px solid #EE1A42' : '1px solid #e5e7eb', background: f[0], color: f[1], opacity: past && !sel ? 0.55 : 1, lineHeight: 1.2 } },
        h('div', { style: { fontSize: 12, fontWeight: 800 } }, g || '–'), h('div', { style: { fontSize: 9 } }, senFmt(w)));
    })));

  // this week's entitlements
  var body;
  if (!run.length) {
    body = h('div', { style: Object.assign({}, card, { textAlign: 'center', color: '#6b7280', fontSize: 13, padding: '30px 20px' }) },
      idx < 0 || idx >= SEN_GAME_WEEKS.length ? 'This week is outside the SEN NFL plan (wc 07/09/26 to wc 22/02/27).' : 'Nothing booked on SEN this week (' + senGameLabel(idx) + ').');
  } else {
    var progs = [];
    run.forEach(function (r) { var g = progs.find(function (x) { return x.prog.id === r.prog.id; }); if (g) g.rows.push(r); else progs.push({ prog: r.prog, rows: [r] }); });
    body = h('div', null, progs.map(function (g) {
      return h('div', { key: g.prog.id, style: card },
        h('div', { style: { display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap', marginBottom: 8 } },
          h('span', { style: { fontSize: 14, fontWeight: 800, color: '#111827' } }, g.prog.name),
          h('span', { style: { fontSize: 12, color: '#374151' } }, g.prog.when),
          g.prog.stations ? h('span', { style: { fontSize: 11, color: '#9ca3af' } }, g.prog.stations) : null),
        g.rows.map(function (r) {
          var ok = r.ent.type === 'info' || senHasMaterial(r.ent, mat[r.ent.id], wk, creatives);
          return h('div', { key: r.ent.id, style: { display: 'flex', gap: 16, padding: '8px 0', borderTop: '1px solid #f1f5f9', alignItems: 'flex-start', flexWrap: 'wrap' } },
            h('div', { style: { width: 260, flex: '0 0 260px' } },
              h('div', { style: { fontSize: 13, fontWeight: 700, color: '#111827' } }, r.ent.name),
              h('div', { style: { fontSize: 11, color: '#6b7280' } }, [r.ent.len, r.qty + ' this week'].filter(Boolean).join(' · ')),
              !ok ? h('div', { style: { fontSize: 11, color: '#b45309', fontWeight: 700, marginTop: 2 } }, 'Needs material') : null),
            h('div', { style: { flex: '1 1 340px', minWidth: 260 } }, editor(r)));
        }));
    }),
    h('div', { style: card }, h('div', { style: Object.assign({}, lab, { marginBottom: 6 }) }, 'Notes for SEN this week'),
      h('textarea', { value: wkData.note || '', rows: 2, placeholder: 'Anything else SEN needs to know (goes at the bottom of the MI)', onChange: function (e) { var v = e.target.value; upd(function (w) { w.note = v; }); }, style: Object.assign({}, inp, { width: '100%', boxSizing: 'border-box', resize: 'vertical' }) })));
  }
  return h('div', null, header, strip, body);
}

// Partner logos for the nav, one colour only: black, flipped to white on the active tab.
var NAV_LOGOS = {
  tapt: { src: 'data:image/png;base64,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', h: 20 },
  sen: { src: 'data:image/png;base64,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', h: 20 },
  qms: { src: 'data:image/png;base64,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', h: 16 },
  rdc: { src: 'data:image/png;base64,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', h: 20 },
  fox: { src: 'data:image/png;base64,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', h: 22 },
  espn: { src: 'data:image/png;base64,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', h: 12 },
  seven: { src: 'data:image/png;base64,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', h: 22 },
};
// ---- Sports Calendar ----
// The big events PointsBet plans around, in Melbourne dates. The master list is the monday.com
// "Upcoming Event Calendar" board; this tab reads the copy kept in the shared store (row v2_sports) and falls
// back to the snapshot below. It flags what lands in the MI week, clash days, and Gold/Silver events with no
// event-specific creative in the library, with a draft brief for Shannon (never sent from here). An event marked
// "No creative needed" (row v2_brief_status) drops out of the brief list until it's restored.
const SPORTS_ROW = "v2_sports";
// Events David has marked "No creative needed". Kept in their own row so the monday sync never overwrites them.
const BRIEF_ROW = "v2_brief_status";
const SPORTS_SNAPSHOT_DATE = "2026-11-28";
const SPORTS_SEED = [{"id":"12742037123","name":"EPL Season 26/27","sport":"Soccer","tier":"Gold","start":"2026-08-22","end":"2027-05-28","kind":"season"},{"id":"12616651521","name":"NBA Season 26/27","sport":"Basketball","tier":"Gold","start":"2026-10-21","end":"2027-06-21","kind":"season"},{"id":"13364649349","name":"Aus Open of Golf","sport":"Golf","tier":"Bronze","start":"2026-12-03","end":"2026-12-06"},{"id":"13663685799","name":"AUS vs NZ - First Test - Perth Stadium","sport":"Cricket","tier":"Silver","start":"2026-12-09","end":"2026-12-13","note":"Days start 1:20pm Melbourne"},{"id":"13663685530","name":"NBA Cup Final","sport":"Basketball","tier":"Bronze","start":"2026-12-12","end":"2026-12-12"},{"id":"13663692354","name":"BBL|16 Season","sport":"Cricket","tier":"Silver","start":"2026-12-12","end":"2027-01-26","kind":"season","note":"Opener reported in Chennai (one source)"},{"id":"13663700127","name":"UFC 335 - Oliveira v Lopes - Las Vegas","sport":"UFC","tier":"Bronze","start":"2026-12-13","end":"2026-12-13"},{"id":"13663685898","name":"AUS vs NZ - Second Test - Adelaide Oval","sport":"Cricket","tier":"Silver","start":"2026-12-17","end":"2026-12-21","note":"Days start 11:30am Melbourne"},{"id":"13663685897","name":"NFL Christmas Games","sport":"NFL","tier":"Silver","start":"2026-12-25","end":"2026-12-26","note":"Fri 25 Dec 12:15pm, then Sat 26 Dec from 5am (Melbourne)","kw":["christmas"]},{"id":"13663669024","name":"Boxing Day Test - AUS v NZ - MCG","sport":"Cricket","tier":"Gold","start":"2026-12-26","end":"2026-12-30","note":"Days start 10:30am","kw":["boxing day"]},{"id":"13663692455","name":"NBA Christmas Day Games","sport":"Basketball","tier":"Silver","start":"2026-12-26","end":"2026-12-26","note":"Five games, 4am to 2:30pm Melbourne","kw":["christmas"]},{"id":"13663685826","name":"AUS vs NZ - New Year's Test - SCG","sport":"Cricket","tier":"Silver","start":"2027-01-04","end":"2027-01-08","note":"Days start 10:30am Melbourne","kw":["new year","pink test"]},{"id":"13663692353","name":"AFC Asian Cup - Saudi Arabia (Socceroos)","sport":"Soccer","tier":"Silver","start":"2027-01-08","end":"2027-02-06","kw":["asian cup","socceroos"]},{"id":"13663727866","name":"Australian Open - Melbourne Park","sport":"Tennis","tier":"Gold","start":"2027-01-11","end":"2027-01-31","note":"Finals Sat 30 and Sun 31 Jan","kw":["australian open","ao "]},{"id":"13663685899","name":"Magic Millions Raceday - Gold Coast","sport":"Horse Racing","tier":"Silver","start":"2027-01-16","end":"2027-01-16","kw":["magic millions"]},{"id":"13663685531","name":"NFL Wild Card Weekend","sport":"NFL","tier":"Silver","start":"2027-01-17","end":"2027-01-19"},{"id":"13663700153","name":"NFL Divisional Round","sport":"NFL","tier":"Silver","start":"2027-01-24","end":"2027-01-25"},{"id":"13663692150","name":"BBL|16 Final (Australia Day)","sport":"Cricket","tier":"Silver","start":"2027-01-26","end":"2027-01-26"},{"id":"13663686006","name":"UFC 336 - Van v Kape - Toronto","sport":"UFC","tier":"Bronze","start":"2027-01-31","end":"2027-01-31"},{"id":"13663685529","name":"NFL Conference Championships","sport":"NFL","tier":"Silver","start":"2027-02-01","end":"2027-02-01","note":"Two games, approx 7am and 10:30am"},{"id":"13663700264","name":"UFC Fight Night Sydney - Salkilld v Saint-Denis","sport":"UFC","tier":"Silver","start":"2027-02-07","end":"2027-02-07","note":"Main card from 12pm Sydney"},{"id":"13663692450","name":"Lightning Stakes Day - Flemington","sport":"Horse Racing","tier":"Silver","start":"2027-02-13","end":"2027-02-13","kw":["lightning"]},{"id":"13663700130","name":"Super Bowl LXI - SoFi Stadium","sport":"NFL","tier":"Gold","start":"2027-02-15","end":"2027-02-15","note":"Kick-off approx 10:30am Melbourne","kw":["super bowl"]},{"id":"13663700131","name":"Blue Diamond Day - Caulfield","sport":"Horse Racing","tier":"Silver","start":"2027-02-20","end":"2027-02-20","kw":["blue diamond"]},{"id":"13663700154","name":"UFC 337 - Orlando","sport":"UFC","tier":"Bronze","start":"2027-02-21","end":"2027-02-21"},{"id":"13663701280","name":"NBA All-Star Game - Phoenix","sport":"Basketball","tier":"Bronze","start":"2027-02-22","end":"2027-02-22"},{"id":"13663680100","name":"NRL Season 2027 (GF TBC)","sport":"NRL","tier":"Gold","start":"2027-02-28","end":"2027-10-03","kind":"season"},{"id":"13663678880","name":"NRL Las Vegas - Season Opener","sport":"NRL","tier":"Gold","start":"2027-02-28","end":"2027-02-28","note":"Sat 27 Feb local in Las Vegas; times TBC","kw":["vegas"]},{"id":"13663679187","name":"Newmarket Day - Flemington","sport":"Horse Racing","tier":"Silver","start":"2027-03-06","end":"2027-03-06","kw":["newmarket"]},{"id":"13663746028","name":"NRL Round 1 - Perth Bears debut v Manly - Perth","sport":"NRL","tier":"Silver","start":"2027-03-07","end":"2027-03-07"},{"id":"13663679186","name":"AUS vs ENG - 150th Anniversary Test - MCG","sport":"Cricket","tier":"Gold","start":"2027-03-11","end":"2027-03-15","note":"Day-night, pink ball, from 2pm","kw":["150th","anniversary test","centenary"]},{"id":"13663701278","name":"Bahrain GP (F1 season opener)","sport":"F1","tier":"Bronze","start":"2027-03-15","end":"2027-03-15"},{"id":"13663678879","name":"AFL Season Opener - Swans v Cats - SCG","sport":"AFL","tier":"Silver","start":"2027-03-17","end":"2027-03-17","note":"7:30pm"},{"id":"13663678881","name":"AFL Season 2027","sport":"AFL","tier":"Gold","start":"2027-03-17","end":"2027-10-02","kind":"season"},{"id":"13663701297","name":"Golden Slipper Day - Rosehill","sport":"Horse Racing","tier":"Gold","start":"2027-03-20","end":"2027-03-20","note":"Five Group 1s incl. the $5M Slipper","kw":["slipper"]},{"id":"13663746132","name":"Richmond v Carlton - MCG","sport":"AFL","tier":"Silver","start":"2027-03-20","end":"2027-03-20","note":"12:35pm"},{"id":"13663746069","name":"Saudi Arabian GP","sport":"F1","tier":"Bronze","start":"2027-03-22","end":"2027-03-22"},{"id":"13663701279","name":"MLB 2027 Season","sport":"Baseball","tier":"Bronze","start":"2027-03-25","end":"2027-09-27","kind":"season","note":"Season depends on the MLB labour deal"},{"id":"13663678878","name":"Australian Cup Day - Flemington","sport":"Horse Racing","tier":"Silver","start":"2027-03-27","end":"2027-03-27","kw":["australian cup"]},{"id":"13663701277","name":"Australian Grand Prix - Albert Park","sport":"F1","tier":"Silver","start":"2027-04-02","end":"2027-04-04","note":"Race Sun 4 Apr; daylight saving ends that morning","kw":["grand prix","f1"]},{"id":"13663746040","name":"The Championships Day 1 - Randwick","sport":"Horse Racing","tier":"Gold","start":"2027-04-03","end":"2027-04-03","note":"Doncaster Mile, TJ Smith, Australian Derby","kw":["championships","doncaster"]},{"id":"13663679111","name":"AFL Gather Round - South Australia","sport":"AFL","tier":"Silver","start":"2027-04-08","end":"2027-04-11","kw":["gather round"]},{"id":"13663746029","name":"The Masters - Augusta","sport":"Golf","tier":"Bronze","start":"2027-04-09","end":"2027-04-12"},{"id":"13663680513","name":"The Championships Day 2 - Randwick","sport":"Horse Racing","tier":"Silver","start":"2027-04-10","end":"2027-04-10","note":"Queen Elizabeth Stakes, Sydney Cup","kw":["championships","queen elizabeth","sydney cup"]},{"id":"13663746133","name":"Japanese GP","sport":"F1","tier":"Bronze","start":"2027-04-11","end":"2027-04-11"},{"id":"13663701290","name":"Chinese GP","sport":"F1","tier":"Bronze","start":"2027-04-18","end":"2027-04-18"},{"id":"13663746226","name":"NBA Playoffs Begin","sport":"Basketball","tier":"Silver","start":"2027-04-18","end":"2027-04-18","kw":["playoffs"]},{"id":"13663679183","name":"Anzac Day - Storm v Rabbitohs","sport":"NRL","tier":"Silver","start":"2027-04-25","end":"2027-04-25","kw":["anzac"]},{"id":"13663701291","name":"AFL Anzac Day Match (TBC)","sport":"AFL","tier":"Silver","start":"2027-04-25","end":"2027-04-25","note":"Fixture not released","kw":["anzac"]},{"id":"13663701790","name":"Miami GP","sport":"F1","tier":"Bronze","start":"2027-05-03","end":"2027-05-03"},{"id":"13663701292","name":"NRL Magic Round - Suncorp","sport":"NRL","tier":"Silver","start":"2027-05-13","end":"2027-05-16","kw":["magic round"]},{"id":"13663746178","name":"Doomben 10,000 Day","sport":"Horse Racing","tier":"Bronze","start":"2027-05-15","end":"2027-05-15"},{"id":"13663680189","name":"PGA Championship - Frisco","sport":"Golf","tier":"Bronze","start":"2027-05-21","end":"2027-05-24"},{"id":"13663678997","name":"Canadian GP","sport":"F1","tier":"Bronze","start":"2027-05-24","end":"2027-05-24"},{"id":"13663679197","name":"State of Origin I - Suncorp (TBC)","sport":"NRL","tier":"Gold","start":"2027-05-26","end":"2027-05-26","note":"Date from one source; NRL yet to confirm","kw":["origin"]},{"id":"13663701457","name":"Queensland Derby Day - Eagle Farm","sport":"Horse Racing","tier":"Bronze","start":"2027-05-29","end":"2027-05-29"},{"id":"13663678996","name":"NBA Finals (dates TBC)","sport":"Basketball","tier":"Gold","start":"2027-06-04","end":"2027-06-21","note":"Finals dates not set","kw":["nba finals"]},{"id":"13663679184","name":"A-League Men Grand Final (TBC)","sport":"Soccer","tier":"Bronze","start":"2027-06-05","end":"2027-06-06"},{"id":"13663701342","name":"UEFA Champions League Final - Spain","sport":"Soccer","tier":"Silver","start":"2027-06-06","end":"2027-06-06"},{"id":"13663680529","name":"Monaco GP","sport":"F1","tier":"Bronze","start":"2027-06-06","end":"2027-06-06"},{"id":"13663680190","name":"Stradbroke Day - Eagle Farm","sport":"Horse Racing","tier":"Silver","start":"2027-06-12","end":"2027-06-12","kw":["stradbroke"]},{"id":"13663746181","name":"French Open Finals","sport":"Tennis","tier":"Bronze","start":"2027-06-12","end":"2027-06-13"},{"id":"13663701814","name":"King's Birthday - Collingwood v Melbourne (TBC)","sport":"AFL","tier":"Gold","start":"2027-06-14","end":"2027-06-14","note":"Fixture not released; traditional match","kw":["king's birthday","kings birthday","big freeze"]},{"id":"13663680531","name":"State of Origin II - Eden Park, Auckland","sport":"NRL","tier":"Gold","start":"2027-06-16","end":"2027-06-16","kw":["origin"]},{"id":"13663746180","name":"US Open (Golf) - Pebble Beach","sport":"Golf","tier":"Bronze","start":"2027-06-18","end":"2027-06-21"},{"id":"13663746175","name":"Portuguese GP","sport":"F1","tier":"Bronze","start":"2027-06-21","end":"2027-06-21"},{"id":"13663746184","name":"FIFA Women's World Cup - Brazil (Matildas)","sport":"Soccer","tier":"Silver","start":"2027-06-25","end":"2027-07-26","kw":["women's world cup","matildas"]},{"id":"13663701909","name":"Rugby World Cup 2027 - Australia","sport":"Rugby Union","tier":"Gold","start":"2027-10-01","end":"2027-11-13","note":"Home World Cup; brief early for lead time","kw":["rugby world cup"]}];
const SPORT_COL = { Tennis: '#fdab3d', Soccer: '#00c875', Cricket: '#df2f4a', Olympics: '#007eb5', NFL: '#9d50dd',
  'Rugby Union': '#c4c4c4', AFL: '#037f4c', NRL: '#579bfc', Golf: '#cab641', Basketball: '#ffcb00', Boxing: '#333333',
  'E-Sports': '#bb3354', Baseball: '#ff007f', F1: '#ff5ac4', UFC: '#784bd1', 'Horse Racing': '#9cd326', Elections: '#66ccff',
  'Car Racing': '#757575' };
const TIER_COL = { Gold: '#fdab3d', Silver: '#c4c4c4', Bronze: '#df2f4a', Other: '#333333' };
const SPORT_STATUS_COL = { LIVE: '#fdab3d', 'TO COME': '#00c875', FINISHED: '#df2f4a' };
// Which of our booked networks carry each sport (drives the MI side of the calendar).
const SPORT_NETS = { NFL: ['ESPN', 'SEN'], Basketball: ['ESPN'], Baseball: ['ESPN'], 'Horse Racing': ['RDC'], AFL: ['Fox Footy', 'SEN'], NRL: ['Tapt'] };
// Library category that holds evergreen creative for each sport.
const SPORT_CAT = { NFL: 'NFL', Basketball: 'NBA', Baseball: 'MLB', 'Horse Racing': 'Racing', AFL: 'AFL', NRL: 'NRL', Soccer: 'World Cup' };
const GROUP_COLS = ['#579bfc', '#a25ddc', '#00c875', '#fdab3d', '#e2445c', '#66ccff', '#037f4c', '#ff642e'];
const MON3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DOW3 = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function spDate(iso) { return new Date(iso + 'T00:00:00'); }
function spAdd(iso, n) { var d = spDate(iso); d.setDate(d.getDate() + n); return localISO(d); }
function spDays(a, b) { return Math.round((spDate(b) - spDate(a)) / 86400000); }
function spDay(iso) { var d = spDate(iso); return DOW3[d.getDay()] + ' ' + d.getDate() + ' ' + MON3[d.getMonth()]; }
function spRange(e) {
  if (!e.start) return 'TBC';
  if (!e.end || e.end === e.start) return spDay(e.start);
  var a = spDate(e.start), b = spDate(e.end);
  if (a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear()) return DOW3[a.getDay()] + ' ' + a.getDate() + ' to ' + spDay(e.end);
  return spDay(e.start) + ' to ' + spDay(e.end);
}
function spStatus(e) {
  if (e.end && e.end < TODAY) return 'FINISHED';
  if (e.start && e.start <= TODAY) return 'LIVE';
  return 'TO COME';
}
function spCountdown(e) {
  var st = spStatus(e);
  if (st === 'FINISHED') return 'Done';
  if (st === 'LIVE') return e.end && e.end !== TODAY ? 'Live, ends ' + spDay(e.end) : 'Today';
  var n = spDays(TODAY, e.start);
  if (n === 1) return 'Tomorrow';
  if (n < 14) return 'in ' + n + ' days';
  if (n < 70) return 'in ' + Math.round(n / 7) + ' weeks';
  return 'in ' + Math.round(n / 30.4) + ' months';
}
// Words that say what the event is, used to find event-specific creative in the library.
function spKeywords(e) {
  if (e.kw && e.kw.length) return e.kw;
  var n = e.name.replace(/\([^)]*\)/g, ' ').toLowerCase();
  var parts = n.split(' - ').map(function (p) { return p.trim(); }).filter(function (p) { return p && !/^aus vs /.test(p); });
  var core = (parts[0] || n).replace(/\b(day|season|games?|match|round|finals?|the|begin|weekend|raceday|20\d\d|\d\d\/\d\d|[ivx]+|lxi)\b/g, ' ').replace(/\s+/g, ' ').trim();
  return core ? [core] : [];
}
function spCoverage(e, creatives) {
  var live = creatives.filter(function (c) {
    if (c.end && c.end < TODAY) return false;
    if (c.end && e.start && c.end < e.start) return false;
    if (c.air && e.end && c.air > e.end) return false;
    return true;
  });
  var kws = spKeywords(e);
  var specific = live.filter(function (c) {
    var t = String(c.title || '').toLowerCase();
    return kws.some(function (k) { return k && t.indexOf(k) >= 0; });
  });
  var cat = SPORT_CAT[e.sport];
  var evergreen = cat ? live.filter(function (c) { return c.cat === cat; }) : [];
  if (e.kind === 'season' && evergreen.length) specific = evergreen;
  return { specific: specific, evergreen: evergreen };
}
function spBriefFlag(e, cov) {
  if (e.kind === 'season' || spStatus(e) !== 'TO COME' || cov.specific.length) return null;
  var n = e.start ? spDays(TODAY, e.start) : 999;
  if (e.tier === 'Gold' && n <= 42) return 'need';
  if (e.tier === 'Silver' && n <= 28) return 'maybe';
  return null;
}
function spShort(e) {
  var parts = e.name.split(' - ').filter(function (p) { return !/^AUS vs? /i.test(p); });
  return parts[0] || e.name;
}
function spBriefText(e, cov) {
  var nets = SPORT_NETS[e.sport] || [];
  var need = e.start ? spAdd(e.start, -10) : null;
  var lines = [
    'Hi Shannon,',
    '',
    'We would like to brief in new creative for ' + e.name + '.',
    '',
    'Event: ' + e.name,
    'When (Melbourne time): ' + spRange(e) + (e.note ? ' (' + e.note + ')' : ''),
    'Priority: ' + e.tier,
    'Where it would run: ' + (nets.length ? nets.join(', ') + ', plus social and digital' : 'Social and digital (no booked TV or radio against this sport)'),
    'Formats: :15 and :30 TV versions, plus social cut-downs (to confirm)',
    'Material needed by: ' + (need ? spDay(need) : 'TBC') + ' so the networks can traffic it (and CAD can be done for RDC and Fox)',
    'Product hook: (add the offer or product angle)',
    cov.evergreen.length ? 'Currently running: ' + cov.evergreen.slice(0, 3).map(function (c) { return c.keyNumber + ' ' + c.title; }).join('; ') : 'Currently running: nothing in the library for this sport',
    '',
    'Regards'
  ];
  return lines.join('\n');
}

// IntelligenceBank "Creative Requests" form (PointsBet portal). The planner can't sign in there, so it opens the
// form in David's browser and lays the brief out field by field, each with a copy button.
const IB_CREATE_URL = 'https://pointsbet.intelligencebank.com/databases/4e00f70516643440c751757060968052/record/create';
function spBriefBody(text) {
  // The email draft without the greeting and sign-off, for the form's Brief Details box.
  var lines = String(text || '').split('\n');
  while (lines.length && (/^hi\b/i.test(lines[0].trim()) || !lines[0].trim())) lines.shift();
  while (lines.length && (/^(regards|thanks|cheers)\b/i.test(lines[lines.length - 1].trim()) || !lines[lines.length - 1].trim())) lines.pop();
  return lines.join('\n');
}
function spIBFields(e, cov, text) {
  var nets = SPORT_NETS[e.sport] || [];
  var due = e.start ? spAdd(e.start, -10) : '';
  if (due && due < TODAY) due = TODAY;
  var ever = cov.evergreen[0];
  return [
    { section: 'Overview', label: 'Request Name', value: spShort(e) + ' ' + (e.start || '').slice(0, 4) + ' - TV and social creative' },
    { section: 'Overview', label: 'Requestor(s)', value: 'David Kearney' },
    { section: 'Overview', label: 'Due Date', value: due, hint: '10 days before the event, so networks can traffic it' },
    { section: 'Overview', label: 'Priority', value: e.tier === 'Gold' ? 'High' : 'Medium', hint: e.tier + ' event' },
    { section: 'Key Deliverables', label: 'Request Type', value: 'Non Flashtalking', hint: 'TV and social, not display ads' },
    { section: 'Key Deliverables', label: 'Brief Details', value: spBriefBody(text), long: true },
    { section: 'Key Deliverables', label: 'Placement', value: nets.length ? nets.join(', ') + ' (TV/radio) and social' : 'Social and digital', hint: 'pick the closest option' },
    { section: 'Key Deliverables', label: 'Consumer Gambling Message (CGM)', value: 'Current CGM', hint: 'as on the Pull Em Evergreen spots' },
    { section: 'Key Deliverables', label: 'Do you have asset examples?', value: ever ? 'Yes - link from Asset Library' : 'No', hint: ever ? ever.keyNumber + ' ' + ever.title : '' },
    { section: 'Production', label: 'Creative Assignee', value: 'Shannon Young (Agency)' }
  ];
}

function SportsCalendar(props) {
  var h = React.createElement;
  var creatives = props.creatives || [], wc = props.wc;
  var stEv = useState(SPORTS_SEED), events = stEv[0], setEvents = stEv[1];
  var stSrc = useState({ kind: 'snapshot', date: SPORTS_SNAPSHOT_DATE }), src = stSrc[0], setSrc = stSrc[1];
  var stQ = useState(''), q = stQ[0], setQ = stQ[1];
  var stTier = useState('All'), tierF = stTier[0], setTierF = stTier[1];
  var stRange = useState('90'), range = stRange[0], setRange = stRange[1];
  var stOnly = useState(false), onlyBrief = stOnly[0], setOnlyBrief = stOnly[1];
  var stOpen = useState({}), closed = stOpen[0], setClosed = stOpen[1];
  var stBrief = useState(null), brief = stBrief[0], setBrief = stBrief[1];
  var stTo = useState(''), shannon = stTo[0], setShannon = stTo[1];
  var stCopied = useState(false), copied = stCopied[0], setCopied = stCopied[1];
  var stIBCopied = useState(''), ibCopied = stIBCopied[0], setIBCopied = stIBCopied[1];
  function copyText(key, text) {
    try { navigator.clipboard.writeText(text).then(function () { setIBCopied(key); setTimeout(function () { setIBCopied(function (k) { return k === key ? '' : k; }); }, 1800); }); } catch (x) {}
  }
  var stSkip = useState({}), skips = stSkip[0], setSkips = stSkip[1];
  var stHid = useState(false), showHidden = stHid[0], setShowHidden = stHid[1];
  var stSkipErr = useState(''), skipErr = stSkipErr[0], setSkipErr = stSkipErr[1];

  function loadSkips() {
    return fetch(SUPA_URL + '/rest/v1/' + SUPA_TABLE + '?id=eq.' + BRIEF_ROW + '&select=data', { headers: SUPA_HDRS })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (rows) { var d = rows && rows[0] && rows[0].data; return (d && d.skip) || {}; });
  }
  // Read the latest copy first, so a change made on another computer isn't lost.
  function setSkip(e, on) {
    var id = String(e.id || e.name);
    var mine = Object.assign({}, skips);
    if (on) mine[id] = { name: e.name, start: e.start || '', at: new Date().toISOString() }; else delete mine[id];
    setSkips(mine);
    setSkipErr('');
    loadSkips().catch(function () { return skips; }).then(function (latest) {
      var next = Object.assign({}, latest);
      if (on) next[id] = mine[id]; else delete next[id];
      setSkips(next);
      return fetch(SUPA_URL + '/rest/v1/' + SUPA_TABLE, {
        method: 'POST',
        headers: Object.assign({}, SUPA_HDRS, { Prefer: 'resolution=merge-duplicates' }),
        body: JSON.stringify([{ id: BRIEF_ROW, data: { skip: next }, client: 'planner-briefs', updated_at: new Date().toISOString() }])
      });
    }).then(function (r) { if (!r || !r.ok) throw new Error('save failed'); })
      .catch(function () { setSkipErr("Couldn't save that change. Check your connection and try again."); });
  }

  useEffect(function () {
    fetch(SUPA_URL + '/rest/v1/' + SUPA_TABLE + '?id=eq.' + SPORTS_ROW + '&select=data,updated_at', { headers: SUPA_HDRS })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (rows) {
        var row = rows && rows[0];
        if (row && row.data && row.data.events && row.data.events.length) {
          setEvents(row.data.events);
          setSrc({ kind: 'live', date: (row.updated_at || '').slice(0, 10) });
        }
      }).catch(function () {});
    loadSkips().then(setSkips).catch(function () {});
    window.storage.get('mi_shannon_email').then(function (v) { if (v && v.value) setShannon(v.value); }).catch(function () {});
  }, []);

  var weekEnd = spAdd(wc, 6);
  var rows = events.map(function (e) {
    var cov = spCoverage(e, creatives);
    var flag = spBriefFlag(e, cov), skipped = !!skips[String(e.id || e.name)];
    return Object.assign({}, e, { status: spStatus(e), cov: cov, flag: skipped ? null : flag, wouldFlag: flag, skipped: skipped });
  });
  var upcoming = rows.filter(function (e) { return e.status !== 'FINISHED'; });
  var inWeekAll = upcoming.filter(function (e) { return e.start && e.start <= weekEnd && (e.end || e.start) >= wc; });
  var inWeek = inWeekAll.filter(function (e) { return e.kind !== 'season'; });
  var seasonsOn = inWeekAll.filter(function (e) { return e.kind === 'season'; });
  // Clash days: two or more Gold/Silver events on the same Melbourne day within the next 90 days.
  var dayMap = {};
  upcoming.forEach(function (e) {
    if (e.tier !== 'Gold' && e.tier !== 'Silver' || e.kind === 'season' || !e.start) return;
    if (e.end && spDays(e.start, e.end) > 4) return;
    var last = e.end || e.start, d = e.start < TODAY ? TODAY : e.start, guard = 0;
    while (d <= last && guard++ < 60) { if (spDays(TODAY, d) <= 90) (dayMap[d] = dayMap[d] || []).push(e); d = spAdd(d, 1); }
  });
  var clashes = Object.keys(dayMap).filter(function (d) { return dayMap[d].length > 1; }).sort().slice(0, 6);
  // Creative to brief: the nearest Gold and Silver one-off events with no event creative, in date order. Flagged
  // events (Gold within 6 weeks, Silver within 4) come up first by date; when one is hidden, the next one along fills in.
  var briefs = upcoming.filter(function (e) {
    return !e.skipped && e.start && e.kind !== 'season' && e.status === 'TO COME' && (e.tier === 'Gold' || e.tier === 'Silver') && !e.cov.specific.length;
  }).sort(function (a, b) { return a.start < b.start ? -1 : a.start > b.start ? 1 : (a.tier === 'Gold' ? -1 : 1); });
  var hiddenBriefs = upcoming.filter(function (e) { return e.skipped; }).sort(function (a, b) { return a.start < b.start ? -1 : 1; });

  var horizon = range === 'all' || range === 'past' ? null : spAdd(TODAY, +range);
  var shown = rows.filter(function (e) {
    if (range !== 'past' && e.status === 'FINISHED') return false;
    if (horizon && e.start && e.start > horizon && e.kind !== 'season') return false;
    if (tierF !== 'All' && e.tier !== tierF) return false;
    if (onlyBrief && !e.flag) return false;
    if (q && (e.name + ' ' + e.sport).toLowerCase().indexOf(q.toLowerCase()) < 0) return false;
    return true;
  }).sort(function (a, b) { return (a.start || '9') < (b.start || '9') ? -1 : (a.start === b.start ? (a.name < b.name ? -1 : 1) : 1); });
  var groups = [];
  shown.forEach(function (e) {
    var key = e.kind === 'season' ? 'season' : (e.start || '').slice(0, 7);
    var g = groups.filter(function (x) { return x.key === key; })[0];
    if (!g) { g = { key: key, items: [] }; groups.push(g); }
    g.items.push(e);
  });
  groups.sort(function (a, b) { return a.key === 'season' ? -1 : b.key === 'season' ? 1 : a.key < b.key ? -1 : 1; });

  var cell = { padding: '0 12px', height: 40, borderBottom: '1px solid #e6e9ef', borderRight: '1px solid #e6e9ef', fontSize: 14, color: '#323338', whiteSpace: 'nowrap', boxSizing: 'border-box' };
  var head = Object.assign({}, cell, { height: 34, fontSize: 13, color: '#111111', fontWeight: 700, textAlign: 'left', background: '#F7F5F2' });
  // Sport and tier are data, not status: plain text with a small colour key. Status gets a tag.
  function swatch(col) { return h('span', { 'aria-hidden': true, style: { width: 10, height: 10, background: col, flex: '0 0 10px' } }); }
  function pill(text, bg) {
    return h('td', { style: cell }, text ? h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 8 } }, swatch(bg), text) : null);
  }
  function statusCell(st) {
    var c = st === 'LIVE' ? ['#E5F1EA', '#087A43'] : st === 'FINISHED' ? ['#FFFFFF', '#A39E97'] : ['#F7F5F2', '#111111'];
    return h('td', { style: cell }, st ? h('span', { style: { display: 'inline-flex', alignItems: 'center', height: 22, padding: '0 8px', borderRadius: 2, background: c[0], color: c[1], fontSize: 13, fontWeight: 700, letterSpacing: '.02em' } }, st) : null);
  }
  function tierTag(t) {
    return h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: t === 'Gold' ? 700 : 400, whiteSpace: 'nowrap' } }, swatch(TIER_COL[t] || '#c4c4c4'), t);
  }
  function chip(text, bg, fg) {
    return h('span', { style: { display: 'inline-flex', alignItems: 'center', height: 24, padding: '0 10px', borderRadius: 12, background: bg, color: fg, fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap' } }, text);
  }
  function segBtn(label, on, onClick) {
    return h('button', { key: label, onClick: onClick, style: { height: 32, padding: '0 12px', border: '1px solid ' + (on ? '#0073ea' : '#c3c6d4'), background: on ? '#cce5ff' : '#fff', color: '#323338', borderRadius: 4, fontSize: 14, cursor: 'pointer' } }, label);
  }
  function creativeCell(e) {
    var txt, bg, fg;
    if (e.cov.specific.length) { txt = e.kind === 'season' ? 'Evergreen running' : 'Creative in library'; bg = '#dff6ea'; fg = '#037f4c'; }
    else if (e.skipped) { txt = 'Not needed'; bg = '#f6f7fb'; fg = '#676879'; }
    else if (e.flag === 'need') { txt = 'Brief needed'; bg = '#fde8eb'; fg = '#d83a52'; }
    else if (e.flag === 'maybe') { txt = 'Brief?'; bg = '#fff1d6'; fg = '#9d5d00'; }
    else if (e.cov.evergreen.length) { txt = 'Evergreen only'; bg = '#e6f2ff'; fg = '#0060b9'; }
    else { txt = 'No creative'; bg = '#f6f7fb'; fg = '#676879'; }
    var title = e.cov.specific.concat(e.cov.evergreen).slice(0, 4).map(function (c) { return c.keyNumber + ' ' + c.title; }).join('\n');
    return h('td', { style: cell, title: title || 'Nothing in the library matches this event' }, chip(txt, bg, fg));
  }
  function hideBtn(e, size) {
    return h('button', { onClick: function () { setSkip(e, true); }, title: 'No creative needed: hide this from Creative to brief', 'aria-label': 'No creative needed for ' + e.name,
      style: { width: size, height: size, padding: 0, flex: '0 0 ' + size + 'px', border: '1px solid #c3c6d4', background: '#fff', color: '#676879', borderRadius: 4, fontSize: 16, lineHeight: 1, cursor: 'pointer' } }, '\u00d7');
  }
  function restoreBtn(e) {
    return h('button', { onClick: function () { setSkip(e, false); }, title: 'Put this back in Creative to brief',
      style: { height: 26, padding: '0 10px', border: '1px solid #c3c6d4', background: '#fff', color: '#323338', borderRadius: 4, fontSize: 13, cursor: 'pointer' } }, 'Restore');
  }
  function row(e, gc) {
    var nets = SPORT_NETS[e.sport] || [];
    return h('tr', { key: e.id || e.name, className: 'mi-row' },
      h('td', { style: Object.assign({}, cell, { width: 6, padding: 0, background: gc, borderRight: 0 }) }),
      h('td', { style: Object.assign({}, cell, { whiteSpace: 'normal', height: 'auto', padding: '8px 12px' }) },
        h('div', { style: { fontSize: 14, color: '#323338' } }, e.name),
        e.note ? h('div', { style: { fontSize: 13, color: '#676879', marginTop: 2 } }, e.note) : null),
      pill(e.sport, SPORT_COL[e.sport] || '#c4c4c4'),
      pill(e.tier || '', TIER_COL[e.tier] || '#c4c4c4'),
      statusCell(e.status),
      h('td', { style: Object.assign({}, cell, { whiteSpace: 'normal', lineHeight: 1.3 }) },
        h('div', null, spRange(e)), h('div', { style: { fontSize: 13, color: '#676879' } }, spCountdown(e))),
      h('td', { style: Object.assign({}, cell, { whiteSpace: 'normal', color: nets.length ? '#323338' : '#676879' }) }, nets.length ? nets.join(', ') : 'Social / digital'),
      creativeCell(e),
      h('td', { style: Object.assign({}, cell, { borderRight: 0, textAlign: 'center' }) },
        e.flag ? h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 } },
          h('button', { onClick: function () { setCopied(false); setBrief({ e: e, text: spBriefText(e, e.cov) }); }, style: { height: 30, padding: '0 10px', background: e.flag === 'need' ? '#0073ea' : '#fff', color: e.flag === 'need' ? '#fff' : '#0073ea', border: '1px solid #0073ea', borderRadius: 4, fontSize: 13, cursor: 'pointer' } }, 'Brief'),
          hideBtn(e, 30))
          : e.skipped ? restoreBtn(e) : null));
  }

  var weekPanel = h('div', { style: { background: '#fff', border: '1px solid #d0d4e4', borderRadius: 8, padding: '16px 20px', marginBottom: 20, display: 'flex', gap: 32, flexWrap: 'wrap' } },
    h('div', { style: { flex: '2 1 420px', minWidth: 0 } },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, flexWrap: 'wrap' } },
        h('span', { style: { fontSize: 16, fontWeight: 600 } }, 'MI week commencing ' + spDay(wc)),
        h('button', { onClick: function () { props.setWC(spAdd(wc, -7)); }, style: { height: 28, padding: '0 10px', border: '1px solid #c3c6d4', background: '#fff', borderRadius: 4, cursor: 'pointer', fontSize: 13 } }, 'Previous'),
        h('button', { onClick: function () { props.setWC(spAdd(wc, 7)); }, style: { height: 28, padding: '0 10px', border: '1px solid #c3c6d4', background: '#fff', borderRadius: 4, cursor: 'pointer', fontSize: 13 } }, 'Next')),
      inWeek.length ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } }, inWeek.map(function (e) {
        var nets = SPORT_NETS[e.sport] || [];
        return h('div', { key: 'w' + (e.id || e.name), style: { display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, flexWrap: 'wrap' } },
          tierTag(e.tier),
          h('span', { style: { fontWeight: 500 } }, e.name),
          h('span', { style: { color: '#676879' } }, spRange(e) + (nets.length ? ' · runs on ' + nets.join(', ') : '')));
      })) : h('div', { style: { fontSize: 14, color: '#676879' } }, 'No one-off events land in this MI week.'),
      seasonsOn.length ? h('div', { style: { fontSize: 14, color: '#676879', marginTop: 10 } }, 'Seasons running: ' + seasonsOn.map(function (e) { return e.name; }).join(', ')) : null),
    h('div', { style: { flex: '1 1 300px', minWidth: 0 } },
      h('div', { style: { fontSize: 16, fontWeight: 600, marginBottom: 10 } }, 'Clash days (next 90 days)'),
      clashes.length ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } }, clashes.map(function (d) {
        return h('div', { key: 'c' + d, style: { fontSize: 14 } }, h('span', { style: { fontWeight: 600 } }, spDay(d) + ': '), dayMap[d].map(spShort).join(', '));
      })) : h('div', { style: { fontSize: 14, color: '#676879' } }, 'No stacked Gold or Silver days coming up.'),
      h('div', { style: { fontSize: 16, fontWeight: 600, margin: '16px 0 8px' } }, 'Creative to brief'),
      briefs.length ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } }, briefs.slice(0, 6).map(function (e) {
        return h('div', { key: 'b' + (e.id || e.name), style: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, flexWrap: 'wrap' } },
          chip(e.tier, e.tier === 'Gold' ? '#fde8eb' : '#fff1d6', e.tier === 'Gold' ? '#d83a52' : '#9d5d00'),
          h('span', null, spShort(e) + ', ' + spDay(e.start)),
          e.flag ? null : h('span', { style: { fontSize: 13, color: '#676879' } }, spCountdown(e)),
          h('button', { onClick: function () { setCopied(false); setBrief({ e: e, text: spBriefText(e, e.cov) }); }, style: { marginLeft: 'auto', height: 26, padding: '0 10px', border: '1px solid #0073ea', color: '#0073ea', background: '#fff', borderRadius: 4, fontSize: 13, cursor: 'pointer' } }, 'Brief'),
          hideBtn(e, 26));
      })) : h('div', { style: { fontSize: 14, color: '#676879' } }, hiddenBriefs.length ? 'Nothing left to brief.' : 'Every Gold and Silver event coming up has creative.'),
      skipErr ? h('div', { style: { fontSize: 13, color: '#d83a52', marginTop: 8 } }, skipErr) : null,
      hiddenBriefs.length ? h('button', { onClick: function () { setShowHidden(!showHidden); }, style: { marginTop: 10, padding: 0, border: 0, background: 'none', color: '#0073ea', fontSize: 13, cursor: 'pointer' } },
        (showHidden ? 'Hide' : 'Show') + ' ' + hiddenBriefs.length + ' marked no creative needed') : null,
      showHidden && hiddenBriefs.length ? h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 } }, hiddenBriefs.map(function (e) {
        return h('div', { key: 'h' + (e.id || e.name), style: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#676879', flexWrap: 'wrap' } },
          h('span', null, spShort(e) + (e.start ? ', ' + spDay(e.start) : '')),
          h('span', { style: { marginLeft: 'auto' } }, restoreBtn(e)));
      })) : null));

  var toolbar = h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 14 } },
    h('input', { value: q, onChange: function (ev) { setQ(ev.target.value); }, placeholder: 'Search events', style: { width: 220, height: 32, padding: '0 10px', fontSize: 14, boxSizing: 'border-box' } }),
    h('span', { style: { width: 8 } }),
    ['All', 'Gold', 'Silver', 'Bronze'].map(function (t) { return segBtn(t, tierF === t, function () { setTierF(t); }); }),
    h('span', { style: { width: 8 } }),
    h('select', { value: range, onChange: function (ev) { setRange(ev.target.value); }, style: { height: 32, fontSize: 14, padding: '0 8px' } },
      h('option', { value: '42' }, 'Next 6 weeks'), h('option', { value: '90' }, 'Next 3 months'), h('option', { value: 'all' }, 'All upcoming'), h('option', { value: 'past' }, 'Include finished')),
    h('label', { style: { display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, marginLeft: 6, cursor: 'pointer' } },
      h('input', { type: 'checkbox', checked: onlyBrief, onChange: function (ev) { setOnlyBrief(ev.target.checked); } }), 'Needs creative only'),
    h('span', { style: { marginLeft: 'auto', fontSize: 13, color: '#676879' } },
      'Source: monday.com Upcoming Event Calendar · ' + (src.kind === 'live' ? 'synced ' + fmt(src.date) : 'snapshot ' + fmt(src.date)) + ' · Melbourne dates'));

  var board = groups.length ? groups.map(function (g, gi) {
    var gc = g.key === 'season' ? '#676879' : GROUP_COLS[(+g.key.slice(5, 7) - 1) % GROUP_COLS.length];
    var title = g.key === 'season' ? 'Seasons running' : MONTHS_FULL[+g.key.slice(5, 7) - 1] + ' ' + g.key.slice(0, 4);
    var isClosed = !!closed[g.key];
    return h('div', { key: g.key, style: { marginBottom: 28 } },
      h('button', { onClick: function () { var n = Object.assign({}, closed); n[g.key] = !isClosed; setClosed(n); }, style: { display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 0, padding: '0 0 8px', cursor: 'pointer', color: gc, fontSize: 18, fontWeight: 600 } },
        h('span', { style: { display: 'inline-block', width: 12, transform: isClosed ? 'rotate(-90deg)' : 'none' } }, '▾'), title,
        h('span', { style: { fontSize: 14, fontWeight: 400, color: '#676879' } }, g.items.length + (g.items.length === 1 ? ' event' : ' events'))),
      isClosed ? null : h('div', { style: { overflowX: 'auto', background: '#fff', borderRadius: 8, border: '1px solid #d0d4e4' } },
        h('table', { style: { width: '100%', minWidth: 1040, borderCollapse: 'collapse', tableLayout: 'fixed' } },
          h('colgroup', null, [6, null, 104, 84, 96, 190, 124, 150, 128].map(function (w, i) { return h('col', { key: i, style: w ? { width: w } : null }); })),
          h('thead', null, h('tr', null,
            h('th', { style: Object.assign({}, head, { width: 6, padding: 0, background: gc, borderRight: 0 }) }),
            h('th', { style: Object.assign({}, head, { textAlign: 'left' }) }, 'Event'),
            h('th', { style: head }, 'Sport'), h('th', { style: head }, 'Tier'), h('th', { style: head }, 'Status'),
            h('th', { style: head }, 'When (Melbourne)'), h('th', { style: head }, 'Our networks'),
            h('th', { style: head }, 'Creative'), h('th', { style: Object.assign({}, head, { borderRight: 0 }) }, ''))),
          h('tbody', null, g.items.map(function (e) { return row(e, gc); })))));
  }) : h('div', { style: { background: '#fff', border: '1px solid #d0d4e4', borderRadius: 8, padding: 24, fontSize: 14, color: '#676879' } }, 'No events match these filters.');

  function ibSection(b) {
    var fields = spIBFields(b.e, b.e.cov, b.text), last = '';
    var btn = { height: 28, padding: '0 10px', border: '1px solid #c3c6d4', background: '#fff', color: '#323338', borderRadius: 4, fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap' };
    return h('div', { style: { marginTop: 20, paddingTop: 16, borderTop: '1px solid #e6e9ef' } },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 } },
        h('div', { style: { fontSize: 16, fontWeight: 600 } }, 'IntelligenceBank Creative Request'),
        h('a', { href: IB_CREATE_URL, target: '_blank', rel: 'noopener', onClick: function () { copyText('Brief Details', spBriefBody(b.text)); },
          style: { marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', height: 32, padding: '0 14px', background: '#0073ea', color: '#fff', borderRadius: 4, fontSize: 14, textDecoration: 'none' } }, 'Open Creative Request')),
      h('div', { style: { fontSize: 13, color: '#676879', marginBottom: 10 } }, 'Opens a new request in IntelligenceBank and copies the Brief Details. Copy the other fields across as you go. Date Received fills itself; set Status there.'),
      fields.map(function (f) {
        var head = f.section !== last ? h('div', { key: 's' + f.label, style: { fontSize: 13, fontWeight: 600, color: '#676879', textTransform: 'uppercase', letterSpacing: '.03em', margin: '12px 0 4px' } }, f.section) : null;
        last = f.section;
        return h(Fragment, { key: f.label }, head,
          h('div', { style: { display: 'flex', alignItems: f.long ? 'flex-start' : 'center', gap: 12, padding: '6px 0', borderBottom: '1px solid #f0f1f5' } },
            h('div', { style: { flex: '0 0 190px', fontSize: 14, color: '#676879' } }, f.label),
            h('div', { style: { flex: '1 1 auto', minWidth: 0, fontSize: 14, color: '#323338', whiteSpace: f.long ? 'pre-wrap' : 'normal', maxHeight: f.long ? 120 : 'none', overflowY: f.long ? 'auto' : 'visible' } },
              f.value || '\u2014', f.hint ? h('div', { style: { fontSize: 12, color: '#676879', marginTop: 2, whiteSpace: 'normal' } }, f.hint) : null),
            h('button', { onClick: function () { copyText(f.label, f.value); }, style: btn, 'aria-label': 'Copy ' + f.label }, ibCopied === f.label ? 'Copied' : 'Copy')));
      }));
  }
  var modal = brief ? h('div', { onClick: function (ev) { if (ev.target === ev.currentTarget) setBrief(null); }, style: { position: 'fixed', inset: 0, background: 'rgba(41,47,76,.45)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 } },
    h('div', { style: { width: 'min(760px, 100%)', maxHeight: 'calc(100vh - 48px)', overflowY: 'auto', boxSizing: 'border-box', background: '#fff', borderRadius: 8, padding: 24, boxShadow: '0 6px 20px rgba(0,0,0,.2)' } },
      h('div', { style: { fontSize: 20, fontWeight: 600, marginBottom: 4 } }, 'Creative brief: ' + brief.e.name),
      h('div', { style: { fontSize: 14, color: '#676879', marginBottom: 14 } }, 'Draft only. Edit it here, then copy it or open it in your email. Nothing is sent from the planner.'),
      h('label', { style: { display: 'block', fontSize: 13, color: '#676879', marginBottom: 4 } }, "Shannon's email"),
      h('input', { value: shannon, onChange: function (ev) { setShannon(ev.target.value); window.storage.set('mi_shannon_email', ev.target.value).catch(function () {}); }, placeholder: 'name@agency.com', style: { width: '100%', height: 32, padding: '0 10px', fontSize: 14, boxSizing: 'border-box', marginBottom: 12 } }),
      h('textarea', { value: brief.text, onChange: function (ev) { setBrief({ e: brief.e, text: ev.target.value }); }, style: { width: '100%', height: 300, padding: 10, fontSize: 14, lineHeight: 1.45, boxSizing: 'border-box', resize: 'vertical' } }),
      h('div', { style: { display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 14 } },
        h('button', { onClick: function () { setBrief(null); }, style: { height: 36, padding: '0 16px', border: '1px solid #c3c6d4', background: '#fff', color: '#323338', borderRadius: 4, fontSize: 14, cursor: 'pointer' } }, 'Close'),
        h('button', { onClick: function () { try { navigator.clipboard.writeText(brief.text).then(function () { setCopied(true); }); } catch (x) {} }, style: { height: 36, padding: '0 16px', border: '1px solid #0073ea', background: '#fff', color: '#0073ea', borderRadius: 4, fontSize: 14, cursor: 'pointer' } }, copied ? 'Copied' : 'Copy brief'),
        h('a', { href: 'mailto:' + encodeURIComponent(shannon) + '?subject=' + encodeURIComponent('Creative brief: ' + brief.e.name) + '&body=' + encodeURIComponent(brief.text), style: { display: 'inline-flex', alignItems: 'center', height: 36, padding: '0 16px', background: '#0073ea', color: '#fff', borderRadius: 4, fontSize: 14, textDecoration: 'none' } }, 'Open in email')),
      ibSection(brief))) : null;

  return h('div', null, weekPanel, toolbar, board, modal);
}

var NAV_TABS = [
  { k: 'sports', label: 'Sports Calendar', icon: 'calendar' },
  { k: 'library', label: 'Library', icon: 'library' },
  { k: 'resizer', label: 'Creative Resizer', icon: 'resize' },
  { k: 'foxfooty', label: 'Fox Footy', logo: 'fox' },
  { k: 'ussports', label: 'ESPN', logo: 'espn' },
  { k: 'rdcmi', label: 'RDC', logo: 'rdc' },
  { k: 'sen', label: 'SEN', logo: 'sen' },
  // Tapt Media (formerly Nine Radio) has nothing running, so its tab is hidden until it does.
  { k: 'tapt', label: 'Tapt Media', logo: 'tapt', hidden: true },
  { k: 'outdoor', label: 'Large Format', logo: 'qms' },
  { k: 'seven', label: '7-Eleven', logo: 'seven' }
];
function navIcon(item, active) {
  var h = React.createElement;
  if (item.logo && NAV_LOGOS[item.logo]) {
    var l = NAV_LOGOS[item.logo];
    return h('img', { src: l.src, alt: '', style: { height: Math.min(l.h, 18), width: 'auto', maxWidth: 48, objectFit: 'contain', display: 'block' } });
  }
  var c = active ? '#ED1B42' : '#111111';
  if (item.icon === 'calendar') return h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: c, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', style: { display: 'block' } },
    h('rect', { x: 3, y: 4, width: 18, height: 17, rx: 2 }), h('path', { d: 'M3 9h18M8 2v4M16 2v4' }), h('circle', { cx: 12, cy: 15, r: 1.6, fill: c, stroke: 'none' }));
  if (item.icon === 'resize') return h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: c, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', style: { display: 'block' } },
    h('path', { d: 'M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5M3 8l6-6M21 8l-6-6M3 16l6 6M21 16l-6 6' }));
  return h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: c, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', style: { display: 'block' } },
    h('rect', { x: 3, y: 5, width: 18, height: 15, rx: 2 }), h('path', { d: 'M3 10h18M8 5l1.5 5M13 5l1.5 5' }));
}

function App() {
  var stTab = useState('sports'),
    tab = stTab[0],
    setTab = stTab[1];
  // Sidebar can fold down to icons so wide tables get the room back.
  var stSide = useState(false), sideMin = stSide[0], setSideMin = stSide[1];
  var SIDE_W = sideMin ? 64 : 208;
  var stPlatform = useState('tv'),
    platform = stPlatform[0],
    setPlatform = stPlatform[1];
  var stC = useState(DEFAULTS),
    creatives = stC[0],
    setC = stC[1];
  var stWC = useState(currentWeekSunday()),
    wc = stWC[0],
    setWC = stWC[1];
  var stRots = useState({}),
    allRots = stRots[0],
    setAllRots = stRots[1];
  var stNotes = useState({}),
    allNotes = stNotes[0],
    setAllNotes = stNotes[1];
  var stAN = useState(null),
    activeNote = stAN[0],
    setActiveNote = stAN[1];
  var stPN = useState('fox'),
    planNet = stPN[0],
    setPlanNet = stPN[1];
  useEffect(function () {
    if (tab === 'foxfooty') { if (platform !== 'tv') setPlatform('tv'); if (planNet !== 'fox') setPlanNet('fox'); }
    else if (tab === 'tapt') { if (platform !== 'radio') setPlatform('radio'); if (planNet !== 'nine') setPlanNet('nine'); }
    else if (tab === 'radio') { if (platform !== 'radio') setPlatform('radio'); if (['nine', 'sen', 'triplem'].indexOf(planNet) < 0) setPlanNet('nine'); }
    if (tab !== 'library' && platform === 'ooh') setPlatform('tv');
  }, [tab]);
  var stON = useState('fox'),
    outNet = stON[0],
    setOutNet = stON[1];
  var stEN = useState('fox'),
    emailNet = stEN[0],
    setEmailNet = stEN[1];
  var stEC = useState(DEFAULT_EMAILS),
    emailConfig = stEC[0],
    setEmailConfig = stEC[1];
  var stRdcMI = useState({}),
    rdcMI = stRdcMI[0],
    setRdcMI = stRdcMI[1];
  var stUsMI = useState({}),
    usMI = stUsMI[0],
    setUsMI = stUsMI[1];
  var stUsOn = useState({}),
    usOn = stUsOn[0],
    setUsOn = stUsOn[1];
  var stUsSplit = useState({}),
    usSplit = stUsSplit[0],
    setUsSplit = stUsSplit[1];
  var stRdcDay = useState('sun'),
    rdcDay = stRdcDay[0],
    setRdcDay = stRdcDay[1];
  var stAdd = useState(false),
    showAdd = stAdd[0],
    setShowAdd = stAdd[1];
  var stNewC = useState(BLANK),
    newC = stNewC[0],
    setNewC = stNewC[1];
  var stLoaded = useState(false),
    loaded = stLoaded[0],
    setLoaded = stLoaded[1];
  var stFlash = useState(''),
    flash = stFlash[0],
    setFlash = stFlash[1];
  var stConfirmClear = useState(false),
    confirmClear = stConfirmClear[0],
    setConfirmClear = stConfirmClear[1];
  var stFoxModal = useState(null),
    foxModal = stFoxModal[0],
    setFoxModal = stFoxModal[1];
  var stShowExp = useState(false),
    showExpired = stShowExp[0],
    setShowExpired = stShowExp[1];
  var stSent = useState({}),
    sentMap = stSent[0],
    setSentMap = stSent[1];
  var stDueOv = useState({}),
    dueOv = stDueOv[0],
    setDueOv = stDueOv[1];
  var stSync = useState('connecting'),
    syncStatus = stSync[0],
    setSyncStatus = stSync[1];
  var syncRef = useRef({
    client: Math.random().toString(36).slice(2),
    ready: false
  });
  var stSnaps = useState({}),
    snaps = stSnaps[0],
    setSnaps = stSnaps[1];
  var stLF = useState([]),
    lfCamps = stLF[0],
    setLfCamps = stLF[1];
  var stTcn = useState(JSON.parse(JSON.stringify(TCN_DEFAULT))),
    tcn = stTcn[0],
    setTcn = stTcn[1];
  var stSen = useState({ weeks: {} }),
    sen = stSen[0],
    setSen = stSen[1];
  var stViewSnap = useState(null),
    viewSnap = stViewSnap[0],
    setViewSnap = stViewSnap[1];
  function isWeekShape(o) {
    if (!o) return false;
    var ks = Object.keys(o);
    return ks.length > 0 && ks.every(function (k) {
      return /^\d{4}-\d{2}-\d{2}$/.test(k);
    });
  }
  function wrapWeek(o) {
    return isWeekShape(o) ? o : o && Object.keys(o).length ? function () {
      var w = {};
      w[currentWeekSunday()] = o;
      return w;
    }() : {};
  }
  var rots = allRots[wc] || {};
  var notes = allNotes[wc] || {};
  function setRots(updater) {
    setAllRots(function (p) {
      var cur = p[wc] || {};
      var next = typeof updater === 'function' ? updater(cur) : updater;
      var u = Object.assign({}, p);
      u[wc] = next;
      return u;
    });
  }
  function setNotes(updater) {
    setAllNotes(function (p) {
      var cur = p[wc] || {};
      var next = typeof updater === 'function' ? updater(cur) : updater;
      var u = Object.assign({}, p);
      u[wc] = next;
      return u;
    });
  }
  // Carry forward: opening a week with no data clones the most recent earlier week
  useEffect(function () {
    if (!loaded) return;
    function carry(all, setAll) {
      if (all[wc]) return;
      var weeks = Object.keys(all).filter(function (k) {
        return k < wc;
      }).sort();
      var src = weeks.length ? weeks[weeks.length - 1] : Object.keys(all).sort()[0];
      if (!src) return;
      setAll(function (p) {
        if (p[wc]) return p;
        var u = Object.assign({}, p);
        u[wc] = JSON.parse(JSON.stringify(p[src]));
        return u;
      });
    }
    carry(allRots, setAllRots);
    carry(allNotes, setAllNotes);
  }, [wc, loaded]);
  function isExpired(c) {
    return !!(c.end && c.end < TODAY);
  }
  useEffect(function () {
    (async function () {
      try {
        var ver = await window.storage.get('mi_v').catch(function () {
          return null;
        });
        if (!ver || ver.value !== SV) {
          await window.storage.set('mi_v', SV).catch(function () {});
          await window.storage.delete('mi_c').catch(function () {});
          await window.storage.delete('mi_r').catch(function () {});
        } else {
          var r1 = await window.storage.get('mi_c').catch(function () {
            return null;
          });
          if (r1 && r1.value) {
            try {
              var ld = JSON.parse(r1.value);
              var mg = ld.map(function (c) {
                var n = Object.assign({}, BLANK_NETS, c.nets);
                if (c.cat === 'AFL') n.rdc = true;
                return Object.assign({}, c, {
                  nets: n
                });
              });
              setC(mg);
              window.storage.set('mi_c', JSON.stringify(mg)).catch(function () {});
            } catch (e) {}
          }
          var r2 = await window.storage.get('mi2_r').catch(function () {
            return null;
          });
          if (!r2 || !r2.value) r2 = await window.storage.get('mi_r').catch(function () {
            return null;
          });
          if (r2 && r2.value) {
            try {
              setAllRots(wrapWeek(JSON.parse(r2.value)));
            } catch (e) {}
          }
          var r3 = await window.storage.get('mi_wc').catch(function () {
            return null;
          });
          if (r3 && r3.value) setWC(snapToSunday(r3.value));
          var r4 = await window.storage.get('mi2_notes').catch(function () {
            return null;
          });
          if (!r4 || !r4.value) r4 = await window.storage.get('mi_notes').catch(function () {
            return null;
          });
          if (r4 && r4.value) {
            try {
              setAllNotes(wrapWeek(JSON.parse(r4.value)));
            } catch (e) {}
          }
          var r5 = await window.storage.get('mi_emails2').catch(function () {
            return null;
          });
          if (r5 && r5.value) {
            try {
              setEmailConfig(Object.assign({}, DEFAULT_EMAILS, JSON.parse(r5.value)));
            } catch (e) {}
          }
          var r6 = await window.storage.get('mi_platform').catch(function () {
            return null;
          });
          if (r6 && r6.value && r6.value !== 'ooh') setPlatform(r6.value);
          var r8 = await window.storage.get('mi_showexp').catch(function () {
            return null;
          });
          if (r8 && r8.value === '1') setShowExpired(true);
          var r9 = await window.storage.get('mi_sent').catch(function () {
            return null;
          });
          if (r9 && r9.value) {
            try {
              setSentMap(JSON.parse(r9.value));
            } catch (e) {}
          }
          var r10 = await window.storage.get('mi_dueov').catch(function () {
            return null;
          });
          if (r10 && r10.value) {
            try {
              setDueOv(JSON.parse(r10.value));
            } catch (e) {}
          }
          var r11 = await window.storage.get('mi2_snaps').catch(function () {
            return null;
          });
          if (r11 && r11.value) {
            try {
              setSnaps(JSON.parse(r11.value));
            } catch (e) {}
          }
          var rUS1 = await window.storage.get('mi2_usmi').catch(function(){return null;}); if(rUS1&&rUS1.value){try{setUsMI(JSON.parse(rUS1.value));}catch(e){}}
          var rUS2 = await window.storage.get('mi2_uson').catch(function(){return null;}); if(rUS2&&rUS2.value){try{setUsOn(JSON.parse(rUS2.value));}catch(e){}}
          var rUS3 = await window.storage.get('mi2_ussplit').catch(function(){return null;}); if(rUS3&&rUS3.value){try{setUsSplit(JSON.parse(rUS3.value));}catch(e){}}
          var rLF = await window.storage.get('mi2_lf').catch(function(){return null;}); if(rLF&&rLF.value){try{setLfCamps(JSON.parse(rLF.value));}catch(e){}}
          var rTC = await window.storage.get('mi2_tcn').catch(function(){return null;}); if(rTC&&rTC.value){try{setTcn(JSON.parse(rTC.value));}catch(e){}}
          var rSN = await window.storage.get('mi2_sen').catch(function(){return null;}); if(rSN&&rSN.value){try{setSen(JSON.parse(rSN.value));}catch(e){}}
          var r7 = await window.storage.get('mi_rdcmi').catch(function () {
            return null;
          });
          if (r7 && r7.value) {
            try {
              var rd = JSON.parse(r7.value);
              Object.keys(rd).forEach(function (wk) {
                var wd = rd[wk];
                if (!wd) return;
                DAYS.forEach(function (dy) {
                  if (!wd[dy]) return;
                  Object.keys(wd[dy]).forEach(function (dpk) {
                    (wd[dy][dpk] || []).forEach(function (sp) {
                      if (sp && sp.q == null) {
                        var m = String(sp.i || '').match(/(\d+)\s*x/i);
                        if (m) {
                          sp.q = m[1];
                          sp.i = String(sp.i).replace(/^\s*\d+\s*x\s*\d*\s*secs?\s*/i, '').replace(/^[\s—-]+/, '').trim();
                        } else if (sp.k) {
                          sp.q = '1';
                        }
                      }
                    });
                  });
                });
              });
              setRdcMI(rd);
            } catch (e) {}
          }
        }
      } catch (e) {}
      setLoaded(true);
    })();
  }, []);
  useEffect(function () {
    if (loaded) window.storage.set('mi_c', JSON.stringify(creatives)).catch(function () {});
  }, [creatives, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi2_r', JSON.stringify(allRots)).catch(function () {});
  }, [allRots, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi_wc', wc).catch(function () {});
  }, [wc, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi2_notes', JSON.stringify(allNotes)).catch(function () {});
  }, [allNotes, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi2_snaps', JSON.stringify(snaps)).catch(function () {});
  }, [snaps, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi2_usmi', JSON.stringify(usMI)).catch(function () {});
  }, [usMI, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi2_uson', JSON.stringify(usOn)).catch(function () {});
  }, [usOn, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi2_ussplit', JSON.stringify(usSplit)).catch(function () {});
  }, [usSplit, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi2_lf', JSON.stringify(lfCamps)).catch(function () {});
  }, [lfCamps, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi2_tcn', JSON.stringify(tcn)).catch(function () {});
  }, [tcn, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi2_sen', JSON.stringify(sen)).catch(function () {});
  }, [sen, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi_emails2', JSON.stringify(emailConfig)).catch(function () {});
  }, [emailConfig, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi_platform', platform).catch(function () {});
  }, [platform, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi_showexp', showExpired ? '1' : '0').catch(function () {});
  }, [showExpired, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi_sent', JSON.stringify(sentMap)).catch(function () {});
  }, [sentMap, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi_dueov', JSON.stringify(dueOv)).catch(function () {});
  }, [dueOv, loaded]);
  useEffect(function () {
    if (loaded) window.storage.set('mi_rdcmi', JSON.stringify(rdcMI)).catch(function () {});
  }, [rdcMI, loaded]);

  // Load xlsx-js-style (styled fork) from CDN so exports can carry cell colours/borders.
  useEffect(function () {
    if (typeof window === 'undefined' || window.__xlsxStyleLoaded) return;
    var s = document.createElement('script');
    s.src = 'vendor/xlsx.bundle.js';
    s.async = true;
    s.onload = function () {
      window.__xlsxStyleLoaded = true;
    };
    s.onerror = function () {
      var c = document.createElement('script');
      c.src = 'https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js';
      c.async = true;
      c.onload = function () {
        window.__xlsxStyleLoaded = true;
      };
      c.onerror = function () {
        console.warn('xlsx-js-style load failed \u2014 exports will lack styling');
      };
      document.head.appendChild(c);
    };
    document.head.appendChild(s);
  }, []);
  useEffect(function () {
    var pn = NETS.filter(function (n) {
      return n.platform === platform && !n.customMI;
    });
    var an = NETS.filter(function (n) {
      return n.platform === platform;
    });
    var fp = pn[0] ? pn[0].k : null;
    if (fp) {
      if (!pn.find(function (n) {
        return n.k === planNet;
      })) setPlanNet(fp);
      if (!pn.find(function (n) {
        return n.k === outNet;
      })) setOutNet(fp);
    }
    if (!an.find(function (n) {
      return n.k === emailNet;
    }) && an[0] && platform !== 'ooh') setEmailNet(an[0].k);
    setActiveNote(null);
  }, [platform]);
  var weekDates = useMemo(function () {
    return getWeekDates(wc);
  }, [wc]);
  var wcEnd = weekDates[6] || '';
  var platformNets = useMemo(function () {
    return NETS.filter(function (n) {
      return n.platform === platform && !n.customMI;
    });
  }, [platform]);
  var allPlatNets = useMemo(function () {
    return NETS.filter(function (n) {
      return n.platform === platform;
    });
  }, [platform]);
  var active = useMemo(function () {
    return creatives.filter(function (c) {
      return (c.air || '0000-00-00') <= wcEnd && (c.end || '9999-12-31') >= wc;
    });
  }, [creatives, wc, wcEnd]);
  function getDR(id, net, day) {
    return rots[id] && rots[id][net] ? rots[id][net][day] || '' : '';
  }
  function getNote(id, day) {
    return notes[id] ? notes[id][day] || '' : '';
  }
  var grouped = useMemo(function () {
    var g = {};
    CAT_ORDER.forEach(function (cat) {
      var it = active.filter(function (c) {
        return c.cat === cat && c.nets && c.nets[planNet] && (showExpired || !isExpired(c));
      });
      if (it.length) g[cat] = it;
    });
    return g;
  }, [active, planNet, showExpired]);
  var expiredCount = useMemo(function () {
    return creatives.filter(function (c) {
      return isExpired(c);
    }).length;
  }, [creatives]);
  var allGrouped = useMemo(function () {
    var g = {};
    CAT_ORDER.forEach(function (cat) {
      var it = creatives.filter(function (c) {
        return c.cat === cat && (showExpired || !isExpired(c)) && libPlatformMatch(c, platform);
      });
      if (it.length) g[cat] = it;
    });
    return g;
  }, [creatives, showExpired, platform]);
  function outRows(net) {
    return active.filter(function (c) {
      return c.nets && c.nets[net] && DAYS.some(function (d) {
        return !!getDR(c.id, net, d);
      });
    });
  }
  var dayTotals = useMemo(function () {
    var t = {};
    DAYS.forEach(function (day, i) {
      t[day] = active.filter(function (c) {
        return c.nets && c.nets[planNet] && dayEnabled(c, weekDates[i] || '');
      }).reduce(function (s, c) {
        return s + (parseFloat(getDR(c.id, planNet, day)) || 0);
      }, 0);
    });
    return t;
  }, [active, planNet, rots, weekDates]);
  var rdcCreatives = useMemo(function () {
    return creatives.filter(function (c) {
      return c.nets && c.nets.rdc && (showExpired || !isExpired(c));
    });
  }, [creatives, showExpired]);
  function zap(msg) {
    setFlash(msg);
    setTimeout(function () {
      setFlash('');
    }, 2500);
  }
  function clearAllocations() {
    if (!confirmClear) {
      setConfirmClear(true);
      setTimeout(function () {
        setConfirmClear(false);
      }, 4000);
      return;
    }
    var nl = (NETS.find(function (n) {
      return n.k === planNet;
    }) || {
      label: planNet
    }).label;
    setRots(function (prev) {
      var u = {};
      Object.keys(prev).forEach(function (id) {
        if (prev[id]) {
          var c = Object.assign({}, prev[id]);
          c[planNet] = {};
          u[id] = c;
        }
      });
      return u;
    });
    setConfirmClear(false);
    zap('✓ Cleared all ' + nl + ' allocations');
  }
  function getCurWeek() {
    return rdcMI[wc] || initRdcWeek();
  }
  function updRdcMI(fn) {
    setRdcMI(function (prev) {
      var week = JSON.parse(JSON.stringify(prev[wc] || initRdcWeek()));
      fn(week);
      var next = Object.assign({}, prev);
      next[wc] = week;
      return next;
    });
  }
  function rdcAddSpot(day, dpk) {
    updRdcMI(function (w) {
      if (!w[day]) w[day] = {};
      if (!w[day][dpk]) w[day][dpk] = [];
      w[day][dpk].push({
        k: '',
        q: '1',
        i: '',
        t: ''
      });
    });
  }
  function rdcRemoveSpot(day, dpk, idx) {
    updRdcMI(function (w) {
      w[day][dpk].splice(idx, 1);
    });
  }
  function rdcUpdateKey(day, dpk, idx, newKey) {
    updRdcMI(function (w) {
      var c = null;
      for (var i = 0; i < creatives.length; i++) {
        if (creatives[i].keyNumber === newKey) {
          c = creatives[i];
          break;
        }
      }
      w[day][dpk][idx].k = newKey;
      w[day][dpk][idx].t = c ? stripDur(c.title) : '';
      if (!w[day][dpk][idx].q) w[day][dpk][idx].q = '1';
    });
  }
  function rdcUpdateField(day, dpk, idx, field, val) {
    updRdcMI(function (w) {
      w[day][dpk][idx][field] = val;
    });
  }
  function rdcCopyFromDaypart(day, targetDpk, sourceDpk) {
    var src = rdcMI[wc] && rdcMI[wc][day] && rdcMI[wc][day][sourceDpk] || [];
    var copy = JSON.parse(JSON.stringify(src.filter(function (s) {
      return !!s.k;
    })));
    updRdcMI(function (w) {
      if (!w[day]) w[day] = {};
      w[day][targetDpk] = copy;
    });
    var sl = (RDC_DAYPARTS.find(function (d) {
      return d.k === sourceDpk;
    }) || {
      label: sourceDpk
    }).label;
    zap('✓ Copied ' + copy.length + ' spot' + (copy.length !== 1 ? 's' : '') + ' from ' + sl);
  }
  function rdcCopyFromDay(targetDay, sourceDay) {
    var src = rdcMI[wc] && rdcMI[wc][sourceDay] || {};
    updRdcMI(function (w) {
      if (!w[targetDay]) w[targetDay] = {};
      RDC_DAYPARTS.forEach(function (dp) {
        // only copy dayparts valid on BOTH days
        if (dp.daysOnly && (!dp.daysOnly.includes(targetDay) || !dp.daysOnly.includes(sourceDay))) return;
        var s = (src[dp.k] || []).filter(function (x) {
          return !!x.k;
        });
        w[targetDay][dp.k] = JSON.parse(JSON.stringify(s));
      });
    });
    var sl = DAY_L[DAYS.indexOf(sourceDay)];
    zap('✓ Copied all timeslots from ' + sl);
  }
  function rdcCopyFromLastWeek() {
    var pd = new Date(wc + 'T00:00:00');
    pd.setDate(pd.getDate() - 7);
    var ps = pd.toISOString().split('T')[0];
    var pw = rdcMI[ps];
    if (!pw) {
      zap('⚠ No previous week data found');
      return;
    }
    var nw = {};
    DAYS.forEach(function (day, i) {
      var dd = weekDates[i] || '';
      nw[day] = {};
      RDC_DAYPARTS.forEach(function (dp) {
        if (dp.daysOnly && !dp.daysOnly.includes(day)) return;
        var prev = pw[day] && pw[day][dp.k] || [];
        var filtered = prev.filter(function (spot) {
          if (!spot.k) return false;
          var c = null;
          for (var j = 0; j < creatives.length; j++) {
            if (creatives[j].keyNumber === spot.k) {
              c = creatives[j];
              break;
            }
          }
          if (!c) return true;
          if (c.air && c.end && c.air === c.end) return false;
          return !c.end || c.end >= dd;
        });
        nw[day][dp.k] = filtered;
      });
    });
    setRdcMI(function (prev) {
      var next = Object.assign({}, prev);
      next[wc] = nw;
      return next;
    });
    zap('✓ Copied from previous week — expired spots removed');
  }
  function exportRDCMI(daysSubset, label) {
    var exportDays = daysSubset && daysSubset.length ? daysSubset : DAYS;
    // Belt-and-braces: dates must be anchored to the week's Sunday so day buckets
    // (sun/mon/tue...) line up with their real dates in the exported file.
    var wcSun = snapToSunday(wc);
    var weekDatesExp = getWeekDates(wcSun);
    var cw = rdcMI[wc] || initRdcWeek();
    var XLSX = getXLSX();
    var hasStyles = XLSX !== XLSX_NPM;
    // 11 columns: DayPart, Time, Booked, (Pointsbet), (Category), Duration, Key Number, EVS ID, Title, Instructions, Expiry
    var rows = [];
    var meta = []; // per-row: {type:'date'|'header'|'spot'|'dpEmpty'|'blank', booked?, dpLabel?}
    function pushRow(arr, m) {
      rows.push(arr);
      meta.push(m || {
        type: 'blank'
      });
    }
    DAYS.forEach(function (day, i) {
      if (exportDays.indexOf(day) < 0) return;
      var dd = weekDatesExp[i] || '';
      pushRow([fmtRDC(dd), '', '', '', '', '', '', '', '', '', ''], {
        type: 'date'
      });
      pushRow(['Day Part', 'Time', 'Booked', '', '', 'Duration', 'Key Number', 'EVS ID', 'Title', 'Instructions/Cut Offs', 'Expiry Date'], {
        type: 'header'
      });
      var dayData = cw[day] || {};
      RDC_DAYPARTS.forEach(function (dp) {
        if (dp.daysOnly && !dp.daysOnly.includes(day)) return;
        var booked = dp.booked(day);
        var spots = (dayData[dp.k] || []).filter(function (spot) {
          return spot && spot.k;
        });
        if (!spots.length) {
          pushRow([dp.label, dp.time, booked, '', '', '', '', '', '', '', ''], {
            type: 'spot',
            dpLabel: true,
            booked: booked
          });
        } else {
          spots.forEach(function (spot, si) {
            var c = null;
            for (var j = 0; j < creatives.length; j++) {
              if (creatives[j].keyNumber === spot.k) {
                c = creatives[j];
                break;
              }
            }
            var qty = spotQty(spot);
            var instr = c ? qty + ' x ' + c.dur + 'secs' : '';
            if (spot.i) instr = instr ? instr + ' — ' + spot.i : spot.i;
            if (c && c.note) instr = instr ? instr + ' — ' + c.note : c.note;
            pushRow([si === 0 ? dp.label : '', dp.time, si === 0 ? booked : '', 'Pointsbet', c ? c.cat : '', c ? c.dur : '', spot.k, '', spot.t || (c ? stripDur(c.title) : spot.k), instr, c && c.end ? fmt(c.end) : ''], {
              type: 'spot',
              dpLabel: si === 0,
              booked: si === 0 ? booked : ''
            });
          });
        }
        pushRow([], {
          type: 'blank'
        });
      });
      pushRow([], {
        type: 'blank'
      });
    });
    try {
      var ws = XLSX.utils.aoa_to_sheet(rows);
      ws['!cols'] = [{
        wch: 26
      }, {
        wch: 30
      }, {
        wch: 13
      }, {
        wch: 11
      }, {
        wch: 20
      }, {
        wch: 10
      }, {
        wch: 18
      }, {
        wch: 9
      }, {
        wch: 42
      }, {
        wch: 22
      }, {
        wch: 13
      }];
      if (hasStyles) {
        var thin = {
          style: 'thin',
          color: {
            rgb: '000000'
          }
        };
        var border = {
          top: thin,
          bottom: thin,
          left: thin,
          right: thin
        };
        var BLACK = '000000',
          WHITE = 'FFFFFF',
          RED = 'C00000';
        function cell(r, c) {
          var a = XLSX.utils.encode_cell({
            r: r,
            c: c
          });
          if (!ws[a]) ws[a] = {
            t: 's',
            v: ''
          };
          return ws[a];
        }
        for (var r = 0; r < meta.length; r++) {
          var m = meta[r];
          if (m.type === 'date') {
            var d0 = cell(r, 0);
            d0.s = {
              font: {
                bold: true,
                sz: 13,
                color: {
                  rgb: RED
                }
              }
            };
          } else if (m.type === 'header') {
            for (var c = 0; c < 11; c++) {
              var hc = cell(r, c);
              hc.s = {
                font: {
                  bold: true,
                  color: {
                    rgb: WHITE
                  },
                  sz: 11
                },
                fill: {
                  fgColor: {
                    rgb: BLACK
                  }
                },
                alignment: {
                  horizontal: c === 0 ? 'left' : 'center',
                  vertical: 'center'
                },
                border: border
              };
            }
          } else if (m.type === 'spot') {
            for (var c2 = 0; c2 < 11; c2++) {
              var sc = cell(r, c2);
              var isBooked = c2 === 2 && /bonus/i.test(String(rows[r][2] || ''));
              sc.s = {
                font: {
                  bold: c2 === 0 && m.dpLabel || isBooked,
                  color: {
                    rgb: isBooked ? RED : BLACK
                  },
                  sz: 11
                },
                alignment: {
                  horizontal: c2 === 0 || c2 === 3 || c2 === 4 || c2 === 6 || c2 === 8 || c2 === 9 ? 'left' : 'center',
                  vertical: 'center'
                },
                border: border
              };
            }
          }
        }
      }
      var wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'RDC MI');
      var wbout = XLSX.write(wb, {
        bookType: 'xlsx',
        type: 'array'
      });
      var blob = new Blob([wbout], {
        type: 'application/octet-stream'
      });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'PointsBet_RDC_MI_WC' + wc + (label ? '_' + label : '') + '.xlsx';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 150);
      zap(hasStyles ? '✓ RDC MI exported (styled)' : '⚠ RDC MI exported — styling not loaded, formatting plain');
      return true;
    } catch (e) {
      zap('⚠ Export failed');
      return false;
    }
  }
  function foxRotationFor(day, dur) {
    // creatives ticked for fox, active that day, matching duration, with a rotation % > 0
    var di = DAYS.indexOf(day);
    var date = weekDates[di] || '';
    var list = [];
    active.forEach(function (c) {
      if (!c.nets || !c.nets.fox) return;
      if (String(c.dur) !== String(dur)) return;
      if (!dayEnabled(c, date)) return;
      var pct = parseFloat(getDR(c.id, 'fox', day)) || 0;
      if (pct > 0) list.push({
        c: c,
        pct: pct
      });
    });
    return list;
  }
  function weightedSequence(list, n) {
    // weighted round-robin: spread creatives across n slots by their pct, interleaved
    if (!list.length || n <= 0) return [];
    var total = list.reduce(function (s, x) {
      return s + x.pct;
    }, 0);
    if (total <= 0) return [];
    var acc = list.map(function () {
      return 0;
    });
    var out = [];
    for (var i = 0; i < n; i++) {
      // add each weight share, pick the highest accumulator
      var best = -1,
        bestVal = -Infinity;
      for (var j = 0; j < list.length; j++) {
        acc[j] += list[j].pct / total;
        if (acc[j] > bestVal) {
          bestVal = acc[j];
          best = j;
        }
      }
      acc[best] -= 1;
      out.push(list[best].c);
    }
    return out;
  }
  function handleFoxUpload(e) {
    var file = e.target.files && e.target.files[0];
    if (!file) {
      return;
    }
    zap('⏳ Reading Fox file: ' + file.name + '…');
    var reader = new FileReader();
    reader.onload = function (ev) {
      try {
        var XLSX = getXLSX();
        var data = new Uint8Array(ev.target.result);
        var wb = XLSX.read(data, {
          type: 'array',
          cellStyles: true
        });
        var sheetName = wb.SheetNames[0];
        var ws = wb.Sheets[sheetName];
        var aoa = XLSX.utils.sheet_to_json(ws, {
          header: 1,
          defval: ''
        });
        // find header row: look for a row containing "Industry Code" and "Day" and "Length"
        var hdrRow = -1,
          codeCol = -1,
          dayCol = -1,
          lenCol = -1;
        for (var r = 0; r < Math.min(aoa.length, 15); r++) {
          var row = aoa[r].map(function (x) {
            return String(x).toLowerCase().trim();
          });
          var ci = row.findIndex(function (x) {
            return x.indexOf('industry') >= 0 && x.indexOf('code') >= 0;
          });
          var di = row.findIndex(function (x) {
            return x === 'day';
          });
          var li = row.findIndex(function (x) {
            return x === 'length';
          });
          if (ci >= 0 && di >= 0 && li >= 0) {
            hdrRow = r;
            codeCol = ci;
            dayCol = di;
            lenCol = li;
            break;
          }
        }
        if (hdrRow < 0) {
          setFoxModal({
            title: 'Could not read Fox file',
            body: 'Couldn\u2019t find a header row with "Industry Code", "Day" and "Length" columns. Make sure you\u2019re uploading Fox\u2019s clear booking sheet.',
            issues: []
          });
          e.target.value = '';
          return;
        }
        var dayMap = {
          sunday: 'sun',
          monday: 'mon',
          tuesday: 'tue',
          wednesday: 'wed',
          thursday: 'thu',
          friday: 'fri',
          saturday: 'sat',
          sun: 'sun',
          mon: 'mon',
          tue: 'tue',
          wed: 'wed',
          thu: 'thu',
          fri: 'fri',
          sat: 'sat'
        };
        // collect spot rows grouped by day, preserving original sheet row index (0-based for XLSX cells)
        var byDay = {};
        DAYS.forEach(function (d) {
          byDay[d] = [];
        });
        var allSpotRows = [];
        for (var rr = hdrRow + 1; rr < aoa.length; rr++) {
          var row = aoa[rr];
          if (!row) continue;
          var dRaw = String(row[dayCol] || '').toLowerCase().trim();
          var dayKey = dayMap[dRaw];
          var lenRaw = String(row[lenCol] || '').replace(/[^0-9]/g, '');
          if (!dayKey || !lenRaw) continue;
          var spot = {
            rowIdx: rr,
            dur: lenRaw,
            day: dayKey
          };
          byDay[dayKey].push(spot);
          allSpotRows.push(spot);
        }
        // ── ASSIGN creatives per day per duration via weighted round-robin ──
        var usedCreatives = {}; // keyNumber -> creative (for lookup table)
        var assigned = 0,
          unmatched = 0,
          issues = [];
        DAYS.forEach(function (day) {
          var spots = byDay[day];
          if (!spots.length) return;
          var byDur = {};
          spots.forEach(function (s) {
            if (!byDur[s.dur]) byDur[s.dur] = [];
            byDur[s.dur].push(s);
          });
          Object.keys(byDur).forEach(function (dur) {
            var slots = byDur[dur];
            var rot = foxRotationFor(day, dur);
            if (!rot.length) {
              unmatched += slots.length;
              issues.push(DAY_L[DAYS.indexOf(day)] + ' :' + dur + ' — ' + slots.length + ' spot' + (slots.length > 1 ? 's' : '') + ' with no matching Fox rotation %');
              slots.forEach(function (s) {
                s.assignedKey = null;
              });
              return;
            }
            var seq = weightedSequence(rot, slots.length);
            slots.forEach(function (s, i) {
              var c = seq[i];
              if (!c) {
                s.assignedKey = null;
                unmatched++;
                return;
              }
              s.assignedKey = c.keyNumber;
              usedCreatives[c.keyNumber] = c;
              assigned++;
            });
          });
        });
        // ── BUILD lookup table (cols P=16,Q=17,R=18 → 0-based 15,16,17) grouped by category ──
        // group used creatives by our CAT_ORDER, with friendly section headers
        var SECTION_LABEL = {
          NRL: 'NRL 2026 Season:',
          AFL: 'AFL 2026 Season:',
          NBA: 'NBA:',
          MLB: 'MLB:',
          Racing: 'RACING:',
          'Foxcatcher/StatMate': 'FOXCATCHER / STATMATE:',
          'World Cup': 'WORLD CUP:',
          Other: 'OTHER:'
        };
        var lookupRowFor = {}; // keyNumber -> 1-based sheet row of its lookup entry
        var P = 15,
          Q = 16,
          R = 17; // 0-based column indices
        var curRow = hdrRow + 1; // start lookup table aligned just under the header, leaving a gap
        // small gap from header
        curRow = hdrRow + 2;
        function setCell(cIdx, rIdx0, val) {
          var addr = XLSX.utils.encode_cell({
            r: rIdx0,
            c: cIdx
          });
          ws[addr] = {
            t: typeof val === 'number' ? 'n' : 's',
            v: val
          };
        }
        CAT_ORDER.forEach(function (cat) {
          var keys = Object.keys(usedCreatives).filter(function (k) {
            return usedCreatives[k].cat === cat;
          });
          if (!keys.length) return;
          // section header
          setCell(P, curRow, SECTION_LABEL[cat] || cat + ':');
          curRow++;
          keys.forEach(function (k) {
            var c = usedCreatives[k];
            setCell(P, curRow, c.keyNumber);
            setCell(Q, curRow, parseInt(c.dur) || c.dur);
            setCell(R, curRow, c.title);
            lookupRowFor[k] = curRow + 1; // store 1-based for formulas
            curRow++;
          });
          curRow++; // blank gap between sections
        });
        // ── INSERT two columns (E,F) after Industry Code, point D/E/F to lookup via formula ──
        // We do this by writing formulas directly. Industry Code is at codeCol (0-based).
        // Match the example: D=code col=P ref, E(code+1)=Q ref, F(code+2)=R ref.
        // Shift existing columns from codeCol+1 onward right by 2 to make room — but the example
        // simply uses cols 5 & 6 (E,F) for dur/title and Fox's real data starts at col 7.
        // Fox's clear sheet already leaves E,F blank (cols 5,6) before Scheduled Date at col 7,
        // so we write into them directly without shifting.
        var eCol = codeCol + 1,
          fCol = codeCol + 2;
        allSpotRows.forEach(function (s) {
          var lr = s.assignedKey ? lookupRowFor[s.assignedKey] : null;
          if (lr) {
            ws[XLSX.utils.encode_cell({
              r: s.rowIdx,
              c: codeCol
            })] = {
              t: 's',
              f: 'P' + lr
            };
            ws[XLSX.utils.encode_cell({
              r: s.rowIdx,
              c: eCol
            })] = {
              t: 'n',
              f: 'Q' + lr
            };
            ws[XLSX.utils.encode_cell({
              r: s.rowIdx,
              c: fCol
            })] = {
              t: 's',
              f: 'R' + lr
            };
          }
        });
        // header labels for E,F
        ws[XLSX.utils.encode_cell({
          r: hdrRow,
          c: eCol
        })] = {
          t: 's',
          v: 'Duration'
        };
        ws[XLSX.utils.encode_cell({
          r: hdrRow,
          c: fCol
        })] = {
          t: 's',
          v: 'Creative Title'
        };
        // expand range to cover lookup table + new cols
        var range = XLSX.utils.decode_range(ws['!ref']);
        if (R > range.e.c) range.e.c = R;
        if (curRow > range.e.r) range.e.r = curRow;
        ws['!ref'] = XLSX.utils.encode_range(range);
        // write out
        var outName = 'PointsBet_FoxFooty_WC' + wc + '.xlsx';
        var wbout = XLSX.write(wb, {
          bookType: 'xlsx',
          type: 'array'
        });
        var blob = new Blob([wbout], {
          type: 'application/octet-stream'
        });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = outName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () {
          URL.revokeObjectURL(url);
        }, 150);
        zap('\u2713 Fox Footy MI exported \u2014 ' + assigned + ' spots assigned' + (unmatched ? ' \u00b7 ' + unmatched + ' unmatched' : ''));
        if (unmatched > 0) {
          setFoxModal({
            title: 'Fox file generated \u2014 ' + unmatched + ' unmatched spot' + (unmatched > 1 ? 's' : ''),
            body: 'The file downloaded with the lookup table and Duration/Creative Title columns filled in. Some spots couldn\u2019t be auto-assigned because no Fox rotation % was set for that day + duration. Set the % in the Weekly Planner and re-upload, or fill those rows in manually.',
            issues: issues
          });
        }
      } catch (err) {
        setFoxModal({
          title: 'Fox file processing failed',
          body: 'Something went wrong reading the file: ' + (err && err.message ? err.message : String(err)),
          issues: []
        });
      }
      e.target.value = '';
    };
    reader.onerror = function () {
      zap('\u26a0 Could not read file');
      e.target.value = '';
    };
    reader.readAsArrayBuffer(file);
  }
  function buildCSV(net) {
    var rows = outRows(net);
    var lbl = (NETS.find(function (n) {
      return n.k === net;
    }) || {
      label: net
    }).label;
    function esc(v) {
      return '"' + String(v || '').replace(/"/g, '""') + '"';
    }
    var data = [];
    DAYS.forEach(function (day, i) {
      var date = weekDates[i] || '';
      var dayRows = rows.filter(function (r) {
        return dayEnabled(r, date) && (parseFloat(getDR(r.id, net, day)) || 0) > 0;
      });
      if (!dayRows.length) return;
      if (data.length) data.push([]);
      data.push([DAY_L[i] + ' ' + fmtShort(date)]);
      data.push(['Key Number', 'Creative Title', 'Duration', 'Category', 'Allocation', 'Notes', 'Key Note']);
      dayRows.forEach(function (r) {
        var raw = getDR(r.id, net, day);
        var alloc = raw + '%';
        return data.push([r.keyNumber, r.title, ':' + r.dur, r.cat, alloc, getNote(r.id, day), r.note || '']);
      });
    });
    var csv = '\uFEFF' + data.map(function (r) {
      return r.map(esc).join(',');
    }).join('\n');
    return {
      csv: csv,
      fname: 'PointsBet_MI_' + lbl.replace(/[^a-zA-Z0-9]/g, '_') + '_WC' + wc + '.csv'
    };
  }
  function exportCSV(net) {
    try {
      var result = buildCSV(net);
      var blob = new Blob([result.csv], {
        type: 'text/csv;charset=utf-8'
      });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = result.fname;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 150);
      return true;
    } catch (e) {
      zap('⚠ Export failed');
      return false;
    }
  }
  // ---- US Sports (ESPN) helpers ----
  function usWeekOn() { return usOn[wc] || {}; }
  function isUsOn(k) { return !!usWeekOn()[k]; }
  function toggleUsOn(k) {
    setUsOn(function (p) {
      var wk = Object.assign({}, p[wc] || {});
      wk[k] = !wk[k];
      var u = Object.assign({}, p); u[wc] = wk; return u;
    });
  }
  function usActiveShowtypes() { return US_SHOWTYPES.filter(function (st) { return isUsOn(st.k); }); }
  function daySplit(day) {
    var cfg = usSplit[wc] && usSplit[wc][day];
    if (!cfg || !cfg.splits || cfg.splits < 2) return { splits: 1, times: [] };
    return cfg;
  }
  function setDaySplit(day, cfg) {
    setUsSplit(function (p) {
      var wk = Object.assign({}, p[wc] || {});
      if (!cfg || cfg.splits < 2) { delete wk[day]; } else { wk[day] = cfg; }
      var u = Object.assign({}, p); u[wc] = wk; return u;
    });
  }
  function daySections(day) {
    var cfg = daySplit(day);
    if (cfg.splits < 2) { return [{ id: 's0', label: 'All day', from: 'Start', to: 'End' }]; }
    var out = [];
    for (var i = 0; i < cfg.splits; i++) {
      var from = i === 0 ? 'Start' : (cfg.times[i - 1] || '?');
      var to = i === cfg.splits - 1 ? 'End' : (cfg.times[i] || '?');
      out.push({ id: 's' + i, label: from + ' \u2013 ' + to, from: from, to: to });
    }
    return out;
  }
  function usPct(day, sec, stKey, creativeId) {
    var d = usMI[wc] && usMI[wc][day] && usMI[wc][day][sec] && usMI[wc][day][sec][stKey];
    return d && d[creativeId] != null ? d[creativeId] : '';
  }
  function setUsPct(day, sec, stKey, creativeId, val) {
    val = String(val).replace(/[^0-9.]/g, '');
    setUsMI(function (p) {
      var wk = Object.assign({}, p[wc] || {});
      var dd = Object.assign({}, wk[day] || {});
      var ss = Object.assign({}, dd[sec] || {});
      var col = Object.assign({}, ss[stKey] || {});
      if (val === '') { delete col[creativeId]; } else { col[creativeId] = val; }
      ss[stKey] = col; dd[sec] = ss; wk[day] = dd;
      var u = Object.assign({}, p); u[wc] = wk; return u;
    });
  }
  function setUsPctWithPair(day, sec, stKey, creativeId, val) {
    setUsPct(day, sec, stKey, creativeId, val);
    var st = US_SHOWTYPES.find(function (x) { return x.k === stKey; });
    if (st && st.pair) {
      var cur = usMI[wc] && usMI[wc][day] && usMI[wc][day][sec] && usMI[wc][day][sec][st.pair];
      var pairHasValue = cur && cur[creativeId] != null && cur[creativeId] !== '';
      if (!pairHasValue) setUsPct(day, sec, st.pair, creativeId, val);
    }
  }
  function usPoolTotal(day, sec, stKey, dur) {
    var col = (usMI[wc] && usMI[wc][day] && usMI[wc][day][sec] && usMI[wc][day][sec][stKey]) || {};
    return Object.keys(col).reduce(function (s2, id) {
      var c = creatives.find(function (x) { return String(x.id) === String(id); });
      if (!c || String(c.dur) !== String(dur)) return s2;
      return s2 + (parseFloat(col[id]) || 0);
    }, 0);
  }
  function usCopyBucket(fromDay, fromSec, fromSt, toDay, toSec, toSt) {
    setUsMI(function (p) {
      var wk = Object.assign({}, p[wc] || {});
      var src = (wk[fromDay] && wk[fromDay][fromSec] && wk[fromDay][fromSec][fromSt]) || {};
      var dd = Object.assign({}, wk[toDay] || {});
      var ss = Object.assign({}, dd[toSec] || {});
      ss[toSt] = Object.assign({}, src);
      dd[toSec] = ss; wk[toDay] = dd;
      var u = Object.assign({}, p); u[wc] = wk; return u;
    });
    zap('\u2713 Copied rotation');
  }
  function usCopyDay(fromDay, toDay) {
    setUsMI(function (p) {
      var wk = Object.assign({}, p[wc] || {});
      wk[toDay] = JSON.parse(JSON.stringify(wk[fromDay] || {}));
      var u = Object.assign({}, p); u[wc] = wk; return u;
    });
    setUsSplit(function (p) {
      var wk = Object.assign({}, p[wc] || {});
      if (wk[fromDay]) wk[toDay] = JSON.parse(JSON.stringify(wk[fromDay])); else delete wk[toDay];
      var u = Object.assign({}, p); u[wc] = wk; return u;
    });
    zap('\u2713 Copied whole day');
  }
  function usCopySection(day, fromSec, toSec) {
    setUsMI(function (p) {
      var wk = Object.assign({}, p[wc] || {});
      var dd = Object.assign({}, wk[day] || {});
      dd[toSec] = JSON.parse(JSON.stringify(dd[fromSec] || {}));
      wk[day] = dd;
      var u = Object.assign({}, p); u[wc] = wk; return u;
    });
    zap('\u2713 Copied timeslot');
  }
  function usCreativesFor() {
    return creatives.filter(function (c) { return c.nets && c.nets.espn && !isExpired(c); }).sort(function (a, b) {
      var ai = US_SPORT_ORDER.indexOf(a.cat), bi = US_SPORT_ORDER.indexOf(b.cat);
      if (ai < 0) ai = 99; if (bi < 0) bi = 99;
      if (ai !== bi) return ai - bi;
      return a.keyNumber < b.keyNumber ? -1 : 1;
    });
  }

  // ---- ESPN export grouping ----
  // One sports code's rotation for a day/timeslot: { creativeId: pct }, blanks and unknown keys dropped.
  function usRotation(day, secId, stKey) {
    var col = (usMI[wc] && usMI[wc][day] && usMI[wc][day][secId] && usMI[wc][day][secId][stKey]) || {};
    var out = {};
    Object.keys(col).forEach(function (id) {
      var v = col[id] == null ? '' : String(col[id]).trim();
      if (v === '') return;
      var c = creatives.find(function (x) { return String(x.id) === String(id); });
      if (!c || (String(c.dur) !== '15' && String(c.dur) !== '30')) return;
      out[id] = v;
    });
    return out;
  }
  function usRotationSig(rot) {
    return Object.keys(rot).sort().map(function (id) { return id + '=' + (parseFloat(rot[id]) || 0); }).join('|');
  }
  // Codes with identical rotations share one block ("NBA + Other Programming"). When every on-air
  // code has the same rotation the block is ALL PROGRAMMING. Codes left empty are listed in `empty`.
  function usGroupsFor(day, secId, active) {
    var groups = [], empty = [];
    active.forEach(function (st) {
      var rot = usRotation(day, secId, st.k);
      if (!Object.keys(rot).length) { empty.push(st); return; }
      var sig = usRotationSig(rot);
      var g = groups.find(function (x) { return x.sig === sig; });
      if (g) g.sts.push(st); else groups.push({ sig: sig, rot: rot, sts: [st] });
    });
    var all = groups.length === 1 && !empty.length && active.length > 1;
    groups.forEach(function (g) {
      g.all = all;
      g.label = all ? US_ALL_LABEL : g.sts.map(function (s) { return s.label; }).join(' + ');
    });
    return { groups: groups, empty: empty, sig: groups.map(function (g) { return g.label + '#' + g.sig; }).join('||') };
  }

  // ---- ESPN export: one-page rotation grid ----
  // One table per spot length. Keys run down the side; across the top, days with identical rotations
  // share a column group, split only where the material changes (a timeslot, or a sports code with
  // its own mix). Each column is one rotation and adds to 100%.
  function usGridColumns(day, active, dur, stats) {
    var slots = [];
    var keyOf = function (id) { var c = creatives.find(function (x) { return String(x.id) === String(id); }); return c ? String(c.keyNumber) : ''; };
    daySections(day).forEach(function (sec) {
      var groups = [];
      active.forEach(function (st) {
        var full = usRotation(day, sec.id, st.k), rot = {};
        Object.keys(full).forEach(function (id) {
          var c = creatives.find(function (x) { return String(x.id) === String(id); });
          if (c && String(c.dur) === dur) rot[id] = full[id];
        });
        if (!Object.keys(rot).length) return;
        var r5 = usRound5(rot, keyOf);
        if (stats && usRotationSig(r5) !== usRotationSig(rot)) stats.rounded += 1;
        rot = r5;
        var sig = usRotationSig(rot);
        var g = groups.find(function (x) { return x.sig === sig; });
        if (g) g.sts.push(st); else groups.push({ sig: sig, rot: rot, sts: [st] });
      });
      if (!groups.length) return;
      var sig = groups.map(function (g) { return g.sts.map(function (s) { return s.k; }).join('+') + '#' + g.sig; }).join('||');
      var last = slots[slots.length - 1];
      if (last && last.sig === sig && last.to === sec.from) { last.to = sec.to; return; }
      slots.push({ from: sec.from, to: sec.to, sig: sig, groups: groups });
    });
    var cols = [];
    slots.forEach(function (s) {
      var allDay = s.from === 'Start' && s.to === 'End';
      var time = allDay ? 'All day' : s.from + ' – ' + s.to;
      s.groups.forEach(function (g) {
        var everyone = g.sts.length === active.length && active.length > 1;
        var prog = everyone ? 'All programming' : g.sts.map(function (x) { return x.label; }).join(' + ');
        var label = everyone ? (allDay ? prog : time) : (allDay ? prog : time + ', ' + prog);
        cols.push({ label: label, rot: g.rot, sig: label + '#' + g.sig });
      });
    });
    return cols;
  }
  function usGridTable(active, dur, stats) {
    var groups = [], prev = -2;
    DAYS.forEach(function (day, di) {
      var cols = usGridColumns(day, active, dur, stats);
      if (!cols.length) return;
      var sig = cols.map(function (c) { return c.sig; }).join('||');
      var last = groups[groups.length - 1];
      if (last && last.sig === sig && prev === di - 1) last.last = di;
      else groups.push({ first: di, last: di, sig: sig, cols: cols });
      prev = di;
    });
    return groups;
  }

  function exportUsXLSX() {
    try {
      var active = usActiveShowtypes();
      if (!active.length) { zap('⚠ Toggle on at least one sports code first'); return false; }
      var XLSX = getXLSX();
      var hasStyles = XLSX !== XLSX_NPM;
      var wd = getWeekDates(wc);
      var dayLbl = function (di) { return DAY_L[di] + ' ' + (fmt(wd[di] || '') || '').slice(0, 5); };
      var C = function (id) { return creatives.find(function (x) { return String(x.id) === String(id); }); };
      var gaps = [], badTotals = [];
      DAYS.forEach(function (day, di) {
        var secs = daySections(day);
        secs.forEach(function (sec) {
          var g = usGroupsFor(day, sec.id, active);
          if (g.groups.length && g.empty.length) gaps.push(g.empty.map(function (s) { return s.label; }).join(', ') + ' ' + DAY_L[di] + (secs.length > 1 ? ' ' + sec.label : ''));
        });
      });
      var stats = { rounded: 0 };
      var tables = [['15', usGridTable(active, '15', stats)], ['30', usGridTable(active, '30', stats)]].filter(function (t) { return t[1].length; });
      if (!tables.length) { zap('⚠ Nothing allocated to export yet'); return false; }
      var firstDay = 6, lastDay = 0;
      tables.forEach(function (t) { t[1].forEach(function (g) { firstDay = Math.min(firstDay, g.first); lastDay = Math.max(lastDay, g.last); }); });
      var INK = '1F2937', MID = '4B5563', PAPER = 'F3F4F6', LINE = 'D1D5DB';
      var thin = { style: 'thin', color: { rgb: LINE } }, box = { top: thin, bottom: thin, left: thin, right: thin };
      var font = function (bold, color) { return { name: 'Calibri', sz: 11, bold: !!bold, color: { rgb: color || INK } }; };
      var bg = function (rgb) { return { patternType: 'solid', fgColor: { rgb: rgb } }; };
      var aoa = [], styles = {}, merges = [], rowsH = [];
      var put = function (r, c, v, s) { while (aoa.length <= r) aoa.push([]); aoa[r][c] = v; if (s) styles[r + ',' + c] = s; };
      var sportRank = ['NFL', 'NBA', 'MLB', 'SM', 'Racing', 'FC', 'Other'];
      var r = 0, maxCols = 0;
      put(r, 0, 'ESPN Material Instructions — WC ' + fmt(wc) + ' (' + DAY_L[firstDay] + (lastDay > firstDay ? '-' + DAY_L[lastDay] : '') + ')', { font: font(true) });
      r += 1;
      var used = {};
      tables.forEach(function (t) { t[1].forEach(function (g) { g.cols.forEach(function (c) { Object.keys(c.rot).forEach(function (id) { used[usSportOf(C(id))] = true; }); }); }); });
      put(r, 2, 'Colour key', { font: font(false, MID), alignment: { horizontal: 'right' } });
      sportRank.filter(function (s) { return used[s]; }).forEach(function (s, i) {
        put(r, 3 + i, US_SPORT_FILL[s][1], { font: font(true), fill: bg(US_SPORT_FILL[s][0]), alignment: { horizontal: 'center' } });
      });
      r += 2;
      tables.forEach(function (t) {
        var dur = t[0], groups = t[1], colmap = [];
        groups.forEach(function (g) { g.cols.forEach(function (c) { colmap.push(c.rot); }); });
        var n = colmap.length; maxCols = Math.max(maxCols, n);
        for (var c0 = 0; c0 < 3 + n; c0++) put(r, c0, c0 === 0 ? ':' + dur + ' SPOTS' : '', { font: font(true, 'FFFFFF'), fill: bg(INK) });
        r += 1;
        ['KEY', 'CREATIVE', 'NOTE'].forEach(function (h, c1) {
          put(r, c1, h, { font: font(true), fill: bg(PAPER), alignment: { vertical: 'center' }, border: box });
          put(r + 1, c1, '', { fill: bg(PAPER), border: box });
          merges.push({ s: { r: r, c: c1 }, e: { r: r + 1, c: c1 } });
        });
        var col = 3;
        groups.forEach(function (g) {
          var lbl = g.first === g.last ? dayLbl(g.first) : dayLbl(g.first) + ' – ' + dayLbl(g.last);
          g.cols.forEach(function (cc, i) {
            put(r, col + i, i === 0 ? lbl : '', { font: font(true, 'FFFFFF'), fill: bg(MID), alignment: { horizontal: 'center' }, border: box });
            put(r + 1, col + i, cc.label, { font: font(true), fill: bg(PAPER), alignment: { horizontal: 'center', vertical: 'center', wrapText: true }, border: box });
          });
          if (g.cols.length > 1) merges.push({ s: { r: r, c: col }, e: { r: r, c: col + g.cols.length - 1 } });
          g.cols.forEach(function (cc) {
            var vals = Object.keys(cc.rot).map(function (id) { return parseFloat(cc.rot[id]) || 0; });
            var s = Math.round(vals.reduce(function (a, b) { return a + b; }, 0) * 100) / 100;
            cc.total = s;
            cc.ok = s === 100 || (vals.length > 1 && vals.every(function (v) { return v === vals[0]; }) && vals[0] === Math.round(100 / vals.length));
            if (!cc.ok) badTotals.push(':' + dur + ' ' + lbl + ' ' + cc.label + ' = ' + s + '%');
          });
          col += g.cols.length;
        });
        rowsH[r + 1] = { hpt: 32 };
        r += 2;
        var idx = function (id) { return creatives.findIndex(function (x) { return String(x.id) === String(id); }); };
        var ids = [];
        colmap.forEach(function (m) { Object.keys(m).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); }); });
        ids.sort(function (a, b) {
          var sa = sportRank.indexOf(usSportOf(C(a))), sb = sportRank.indexOf(usSportOf(C(b)));
          return sa !== sb ? sa - sb : idx(a) - idx(b);
        });
        ids.forEach(function (id) {
          var cr = C(id), tint = bg(US_SPORT_FILL[usSportOf(cr)][0]);
          put(r, 0, cr.keyNumber, { font: font(true), fill: tint, border: box });
          put(r, 1, stripDur(cr.title), { font: font(false), fill: tint, border: box });
          put(r, 2, cr.note || '', { font: font(false), fill: tint, border: box });
          colmap.forEach(function (m, i) {
            var on = m[id] != null;
            put(r, 3 + i, on ? m[id] + '%' : '–', { font: font(on, on ? INK : '9CA3AF'), fill: tint, alignment: { horizontal: 'center' }, border: box });
          });
          r += 1;
        });
        put(r, 2, 'Total', { font: font(true, MID), alignment: { horizontal: 'right' } });
        var ci = 0;
        groups.forEach(function (g) {
          g.cols.forEach(function (cc) {
            put(r, 3 + ci, cc.total + '%', { font: font(true, cc.ok ? MID : 'C00000'), alignment: { horizontal: 'center' } });
            ci += 1;
          });
        });
        r += 2;
      });
      var rows = aoa.map(function (row) { var o = []; for (var i = 0; i < row.length; i++) o.push(row[i] == null ? '' : row[i]); return o; });
      var ws = XLSX.utils.aoa_to_sheet(rows);
      if (hasStyles) {
        Object.keys(styles).forEach(function (k) {
          var p = k.split(','), a = XLSX.utils.encode_cell({ r: +p[0], c: +p[1] });
          if (!ws[a]) ws[a] = { t: 's', v: '' };
          ws[a].s = styles[k];
        });
      }
      ws['!merges'] = merges;
      ws['!cols'] = [{ wch: 17 }, { wch: 64 }, { wch: 26 }];
      for (var w = 0; w < maxCols; w++) ws['!cols'].push({ wch: 13 });
      ws['!rows'] = rowsH;
      var wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'ESPN MI');
      var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      var blob = new Blob([wbout], { type: 'application/octet-stream' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a'); a.href = url;
      a.download = 'PointsBet_ESPN_US_Sports_WC' + wc + '.xlsx';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 150);
      var warn = [];
      if (gaps.length) warn.push('no rotation for: ' + gaps.join('; '));
      if (badTotals.length) warn.push('not 100%: ' + badTotals.join('; '));
      var note = stats.rounded ? ' \u00b7 ' + stats.rounded + ' rotations rounded to 5% steps' : '';
      zap(warn.length ? '\u2713 ESPN MI exported' + note + ' \u00b7 \u26a0 ' + warn.join(' \u00b7 ') : '\u2713 ESPN US Sports MI exported' + note);
      return true;
    } catch (e) { zap('⚠ Export failed: ' + (e && e.message ? e.message : e)); return false; }
  }

  function exportGridXLSX(net) {
    try {
      var rows = outRows(net);
      var lbl = (NETS.find(function (n) { return n.k === net; }) || { label: net }).label;
      var XLSX = getXLSX();
      var hasStyles = XLSX !== XLSX_NPM;
      var aoa = [], meta = [];
      var push = function (arr, m) { var rr = arr.slice(); while (rr.length < 8) rr.push(''); aoa.push(rr); meta.push(m || { type: 'blank' }); };
      push([lbl + ' \u2014 Material Instructions \u2014 WC ' + fmt(wc)], { type: 'title' });
      push([], { type: 'blank' });
      var any = false;
      DAYS.forEach(function (day, i) {
        var date = weekDates[i] || '';
        var dayRows = rows.filter(function (r) { return dayEnabled(r, date) && (parseFloat(getDR(r.id, net, day)) || 0) > 0; });
        if (!dayRows.length) return;
        any = true;
        push([DAY_L[i] + ' ' + fmt(date)], { type: 'date' });
        push(['Key Number', 'Creative Title', 'Duration', 'Category', 'Allocation', 'Notes', 'Key Note'], { type: 'header' });
        dayRows.forEach(function (r) {
          push([r.keyNumber, r.title, ':' + r.dur, r.cat, getDR(r.id, net, day) + '%', getNote(r.id, day) || '', r.note || ''], { type: 'spot' });
        });
        push([], { type: 'blank' });
      });
      if (!any) { zap('\u26A0 No ' + lbl + ' spots allocated this week'); return false; }
      var ws = XLSX.utils.aoa_to_sheet(aoa);
      ws['!cols'] = [{ wch: 20 }, { wch: 44 }, { wch: 10 }, { wch: 20 }, { wch: 12 }, { wch: 26 }, { wch: 30 }];
      if (hasStyles) {
        var thin = { style: 'thin', color: { rgb: '000000' } };
        var border = { top: thin, bottom: thin, left: thin, right: thin };
        var BLACK = '000000', WHITE = 'FFFFFF', RED = 'C00000';
        function cell(r, c) { var a = XLSX.utils.encode_cell({ r: r, c: c }); if (!ws[a]) ws[a] = { t: 's', v: '' }; return ws[a]; }
        for (var r = 0; r < meta.length; r++) {
          var m = meta[r];
          if (m.type === 'title') { var t0 = cell(r, 0); t0.s = { font: { bold: true, sz: 14, color: { rgb: RED } } }; }
          else if (m.type === 'date') { var d0 = cell(r, 0); d0.s = { font: { bold: true, sz: 12, color: { rgb: RED } } }; }
          else if (m.type === 'header') { for (var c = 0; c < 7; c++) { var hc = cell(r, c); hc.s = { font: { bold: true, color: { rgb: WHITE }, sz: 11 }, fill: { fgColor: { rgb: BLACK } }, alignment: { horizontal: c === 4 ? 'center' : 'left', vertical: 'center' }, border: border }; } }
          else if (m.type === 'spot') { for (var c2 = 0; c2 < 7; c2++) { var sc = cell(r, c2); sc.s = { font: { color: { rgb: BLACK }, sz: 11 }, alignment: { horizontal: c2 === 4 ? 'center' : 'left', vertical: 'center' }, border: border }; } }
        }
      }
      var wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, lbl.slice(0, 28));
      var wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      var blob = new Blob([wbout], { type: 'application/octet-stream' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'PointsBet_MI_' + lbl.replace(/[^a-zA-Z0-9]/g, '_') + '_WC' + wc + '.xlsx';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 150);
      return true;
    } catch (e) { zap('\u26A0 Export failed'); return false; }
  }
  function prepareEmail(net, opts) {
    opts = opts || {};
    var ok = net === 'rdc' ? exportRDCMI(opts.subset, opts.suffix) : (net === 'fox' || net === 'espn') ? exportGridXLSX(net) : exportCSV(net);
    if (!ok) return;
    var cfg = emailConfig[net];
    if (!cfg || !cfg.to) {
      zap('⚠ Add a To address in Email Prep first');
      return;
    }
    var d = fmt(wc);
    var params = [];
    var ccList = (cfg.cc || '').split(',').map(function (s) {
      return s.trim();
    }).filter(function (s) {
      return !!s;
    });
    if (ccList.length) params.push('cc=' + encodeURIComponent(ccList.join(',')));
    var subj = (cfg.subject || '').replace(/\[WC_DATE\]/g, d) + (opts.label ? ' (' + opts.label + ')' : '');
    params.push('subject=' + encodeURIComponent(subj));
    var pending = active.filter(function (c) {
      return c.nets && c.nets[net] && c.mat && c.mat !== 'ok';
    }).map(function (c) {
      return c.keyNumber;
    });
    // Snapshot exactly what this send instructed
    (function () {
      var snapLines = [];
      if (net === 'rdc') {
        var cw = rdcMI[wc] || {};
        var days = opts.subset && opts.subset.length ? opts.subset : DAYS;
        days.forEach(function (day) {
          var dd = cw[day] || {};
          Object.keys(dd).forEach(function (dpk) {
            (dd[dpk] || []).forEach(function (sp) {
              if (sp && sp.k) snapLines.push({
                key: sp.k,
                detail: day.toUpperCase() + ' ' + dpk + ' x' + (sp.q || '1')
              });
            });
          });
        });
      } else {
        active.forEach(function (c) {
          if (!(c.nets && c.nets[net])) return;
          var em = {};
          DAYS.forEach(function (d, i) {
            em[d] = dayEnabled(c, weekDates[i] || '');
          });
          var nr = rots[c.id] && rots[c.id][net] || {};
          var ws = weeklyState(nr, em);
          var det = ws.mix ? DAYS.filter(function (d) {
            return em[d] && nr[d] !== '';
          }).map(function (d) {
            return d.toUpperCase() + ' ' + nr[d] + '%';
          }).join(' · ') : ws.val !== '' ? ws.val + '% all week' : null;
          if (det) snapLines.push({
            key: c.keyNumber,
            detail: det
          });
        });
      }
      var rowKey = opts.rowKey || net;
      setSnaps(function (p) {
        var u = Object.assign({}, p);
        u[wc] = Object.assign({}, u[wc] || {});
        u[wc][rowKey] = {
          at: new Date().toISOString(),
          net: net,
          label: opts.label || '',
          lines: snapLines
        };
        return u;
      });
      if (opts.rowKey) {
        setSentMap(function (p) {
          var u = Object.assign({}, p);
          u[wc] = Object.assign({}, u[wc] || {});
          u[wc][opts.rowKey] = true;
          return u;
        });
      }
    })();
    var bodyTxt = (cfg.body || '').replace(/\[WC_DATE\]/g, d);
    if (pending.length) {
      bodyTxt = bodyTxt.replace(/\n\nRegards\s*$/, '') + '\n\nThe following material will be fed through: ' + pending.join(', ') + '.\n\nRegards';
    }
    params.push('body=' + encodeURIComponent(bodyTxt));
    var toList = (cfg.to || '').split(',').map(function (s) {
      return s.trim();
    }).filter(function (s) {
      return !!s;
    });
    var ma = document.createElement('a');
    ma.href = 'mailto:' + toList.join(',') + (params.length ? '?' + params.join('&') : '');
    document.body.appendChild(ma);
    ma.click();
    document.body.removeChild(ma);
    zap('✓ ' + (net === 'rdc' ? 'RDC MI' : 'CSV') + ' downloaded — email client opening');
  }
  var stRotSel = useState({}),
    rotSel = stRotSel[0],
    setRotSel = stRotSel[1];
  var SEND_ROWS = [{
    k: 'fox',
    net: 'fox',
    label: 'Fox Footy',
    defOff: 2
  }, {
    k: 'espn',
    net: 'espn',
    label: 'ESPN / Disney',
    defOff: 2
  }, {
    k: 'rdc_early',
    net: 'rdc',
    label: 'RDC — Sun–Tue',
    defOff: 4,
    subset: ['sun', 'mon', 'tue'],
    suffix: 'Sun-Tue',
    emailLabel: 'Sun–Tue'
  }, {
    k: 'rdc_late',
    net: 'rdc',
    label: 'RDC — Wed–Sat',
    defOff: 2,
    subset: ['wed', 'thu', 'fri', 'sat'],
    suffix: 'Wed-Sat',
    emailLabel: 'Wed–Sat'
  }, {
    k: 'nine',
    net: 'nine',
    label: 'Tapt Media',
    defOff: 2
  }, {
    k: 'sen',
    net: 'sen',
    label: 'SEN Radio',
    defOff: 2
  }, {
    k: 'triplem',
    net: 'triplem',
    label: 'Triple M',
    defOff: 2
  }];
  function rowDue(row) {
    var off = dueOv[row.k] != null && dueOv[row.k] !== '' ? parseInt(dueOv[row.k]) : row.defOff;
    if (isNaN(off)) off = row.defOff;
    return addDaysISO(wc, -off);
  }
  function rowSent(row) {
    return !!(sentMap[wc] && sentMap[wc][row.k]);
  }
  function toggleSent(row) {
    setSentMap(function (p) {
      var u = Object.assign({}, p);
      u[wc] = Object.assign({}, u[wc] || {});
      u[wc][row.k] = !u[wc][row.k];
      return u;
    });
  }
  function rowStatus(row) {
    if (rowSent(row)) return {
      t: 'Sent ✓',
      bg: '#dcfce7',
      co: '#166534'
    };
    var due = rowDue(row);
    var diff = Math.round((new Date(due + 'T00:00:00') - new Date(TODAY + 'T00:00:00')) / 864e5);
    if (diff < 0) return {
      t: 'Overdue ' + -diff + 'd',
      bg: '#fee2e2',
      co: '#991b1b'
    };
    if (diff === 0) return {
      t: 'Due today',
      bg: '#fef3c7',
      co: '#92400e'
    };
    if (diff <= 2) return {
      t: 'Due in ' + diff + 'd',
      bg: '#fef9c3',
      co: '#854d0e'
    };
    return {
      t: 'Due ' + fmtShort(due),
      bg: '#f3f4f6',
      co: '#6b7280'
    };
  }
  var expiringThisWeek = useMemo(function () {
    var end = weekDates[6] || '';
    return creatives.filter(function (c) {
      return c.end && c.end >= wc && c.end <= end;
    });
  }, [creatives, wc, weekDates]);
  function icsEscape(t) {
    return String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,');
  }
  function downloadICS() {
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PointsBet//MI Planner//EN', 'CALSCALE:GREGORIAN'];
    SEND_ROWS.forEach(function (row) {
      if (rowSent(row)) return;
      var due = rowDue(row).replace(/-/g, '');
      var cfg = emailConfig[row.net] || {};
      lines.push('BEGIN:VEVENT');
      lines.push('UID:mi-' + row.k + '-' + wc + '@pointsbet-mi-planner');
      lines.push('DTSTART:' + due + 'T090000');
      lines.push('DTEND:' + due + 'T091500');
      lines.push('SUMMARY:' + icsEscape('Send ' + row.label + ' MIs — WC ' + fmt(wc)));
      lines.push('DESCRIPTION:' + icsEscape('To: ' + (cfg.to || 'not set') + (cfg.cc ? ' | CC: ' + cfg.cc : '') + ' — export from the MI Planner and send.'));
      lines.push('BEGIN:VALARM');
      lines.push('ACTION:DISPLAY');
      lines.push('DESCRIPTION:' + icsEscape(row.label + ' MIs due'));
      lines.push('TRIGGER:-PT1H');
      lines.push('END:VALARM');
      lines.push('END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    var blob = new Blob([lines.join('\r\n')], {
      type: 'text/calendar'
    });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'MI_Deadlines_WC' + wc + '.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 150);
    zap('✓ Calendar file downloaded — open it to add reminders to Outlook');
  }
  function sendRotationEmail() {
    var cfg = emailConfig[emailNet] || {};
    if (!cfg.to) {
      zap('\u26A0 Add a To address first');
      return;
    }
    var keys = Object.keys(rotSel).filter(function (k) {
      return rotSel[k];
    });
    if (!keys.length) {
      zap('\u26A0 Select at least one creative');
      return;
    }
    var firstName = cfg.to.split(',')[0].split('@')[0].split('.')[0] || '';
    firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1);
    var nl = (NETS.find(function (n) {
      return n.k === emailNet;
    }) || {
      label: emailNet
    }).label;
    var lines = [],
      anyPct = false,
      anyBlank = false;
    keys.forEach(function (k) {
      var cr = creatives.find(function (c) {
        return c.keyNumber === k;
      });
      var v = '';
      if (cr && rots[cr.id] && rots[cr.id][emailNet]) {
        var em = {};
        DAYS.forEach(function (d, i) {
          em[d] = dayEnabled(cr, weekDates[i] || '');
        });
        var ws = weeklyState(rots[cr.id][emailNet], em);
        if (ws.mix) {
          v = 'varies by day';
          anyPct = true;
        } else if (ws.val !== '') {
          v = ws.val + '%';
          anyPct = true;
        }
      }
      if (!v) anyBlank = true;
      lines.push(k + (v ? ' - ' + v : ''));
    });
    var ask = anyPct ? 'For the below spots can we go with this rotation please?' : 'Can we rotate the below evenly through our booked spots please?';
    var body = 'Hi ' + firstName + ',\n\n' + ask + '\n\n' + lines.join('\n') + (anyPct && anyBlank ? '\n\nAny spots without a percentage can be split evenly.' : '') + '\n\nThanks!';
    var params = [];
    var ccList = (cfg.cc || '').split(',').map(function (x) {
      return x.trim();
    }).filter(function (x) {
      return !!x;
    });
    if (ccList.length) params.push('cc=' + encodeURIComponent(ccList.join(',')));
    params.push('subject=' + encodeURIComponent('PointsBet \u2014 ' + nl + ' Rotation Update'));
    params.push('body=' + encodeURIComponent(body));
    var ma = document.createElement('a');
    ma.href = 'mailto:' + cfg.to + (params.length ? '?' + params.join('&') : '');
    document.body.appendChild(ma);
    ma.click();
    document.body.removeChild(ma);
    setRotSel({});
    zap('\u2713 Rotation update email opening');
  }
  function backupState() {
    var out = {
      v: 'v2',
      exported: new Date().toISOString(),
      creatives: creatives,
      rots: allRots,
      notes: allNotes,
      emails: emailConfig,
      rdcMI: rdcMI,
      usMI: usMI,
      usOn: usOn,
      usSplit: usSplit,
      sentMap: sentMap,
      dueOv: dueOv,
      snaps: snaps,
      lf: lfCamps,
      tcn: tcn,
      sen: sen,
      wc: wc,
      platform: platform
    };
    var blob = new Blob([JSON.stringify(out, null, 2)], {
      type: 'application/json'
    });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'mi-planner-backup-' + TODAY + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 150);
    zap('\u2713 Backup downloaded');
  }
  function restoreState(e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      try {
        var d = JSON.parse(ev.target.result);
        if (d.creatives) setC(d.creatives);
        if (d.rots) setAllRots(wrapWeek(d.rots));
        if (d.notes) setAllNotes(wrapWeek(d.notes));
        if (d.snaps) setSnaps(d.snaps);
        if (d.sentMap) setSentMap(d.sentMap);
        if (d.dueOv) setDueOv(d.dueOv);
        if (d.emails) setEmailConfig(Object.assign({}, DEFAULT_EMAILS, d.emails));
        if (d.rdcMI) setRdcMI(d.rdcMI);
        if (d.usMI) setUsMI(d.usMI);
        if (d.usOn) setUsOn(d.usOn);
        if (d.usSplit) setUsSplit(d.usSplit);
        if (d.lf) setLfCamps(d.lf);
        if (d.tcn) setTcn(d.tcn);
        if (d.sen) setSen(d.sen);
        if (d.wc) setWC(snapToSunday(d.wc));
        if (d.platform && d.platform !== 'ooh') setPlatform(d.platform);
        zap('\u2713 Backup restored');
      } catch (err) {
        zap('\u26A0 Could not read backup file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }
  function mainPayload() {
    return {
      rots: allRots,
      notes: allNotes,
      rdcMI: rdcMI,
      sentMap: sentMap,
      dueOv: dueOv,
      emails: emailConfig,
      snaps: snaps,
      usMI: usMI,
      usOn: usOn,
      usSplit: usSplit,
      lf: lfCamps,
      tcn: tcn,
      sen: sen
    };
  }
  function crePayload() {
    return {
      creatives: creatives
    };
  }
  function applyMain(row) {
    var d = row.data || {};
    syncRef.current.mainJson = canonJSON(d);
    syncRef.current.mainStamp = row.updated_at || '';
    if (d.rots) setAllRots(wrapWeek(d.rots));
    if (d.notes) setAllNotes(wrapWeek(d.notes));
    if (d.snaps) setSnaps(d.snaps);
    if (d.rdcMI) setRdcMI(d.rdcMI);
    // Only take ESPN and large format data from the cloud when it has some, so a device that has never
    // held any can't wipe another device's copy the first time they both sync.
    if (d.usMI && Object.keys(d.usMI).length) setUsMI(d.usMI);
    if (d.usOn && Object.keys(d.usOn).length) setUsOn(d.usOn);
    if (d.usSplit && Object.keys(d.usSplit).length) setUsSplit(d.usSplit);
    if (d.lf && d.lf.length) setLfCamps(d.lf);
    if (d.tcn && d.tcn.windows && (Object.keys(d.tcn.weeks || {}).length || (d.tcn.library || []).length)) setTcn(d.tcn);
    if (d.sen && Object.keys(d.sen.weeks || {}).length) setSen(d.sen);
    if (d.sentMap) setSentMap(d.sentMap);
    if (d.dueOv) setDueOv(d.dueOv);
    if (d.emails) setEmailConfig(Object.assign({}, DEFAULT_EMAILS, d.emails));
  }
  function applyCre(row) {
    var d = row.data || {};
    syncRef.current.creJson = canonJSON(d);
    syncRef.current.creStamp = row.updated_at || '';
    if (d.creatives) setC(d.creatives.map(function (c) {
      return Object.assign({}, c, {
        nets: Object.assign({}, BLANK_NETS, c.nets)
      });
    }));
  }
  function pushRow(rowId, json, slot) {
    setSyncStatus('saving');
    var stamp = new Date().toISOString();
    fetch(SUPA_URL + '/rest/v1/' + SUPA_TABLE, {
      method: 'POST',
      headers: Object.assign({}, SUPA_HDRS, {
        Prefer: 'resolution=merge-duplicates'
      }),
      body: JSON.stringify([{
        id: rowId,
        data: JSON.parse(json),
        client: syncRef.current.client,
        updated_at: stamp
      }])
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      syncRef.current[slot + 'Json'] = canonJSON(JSON.parse(json));
      syncRef.current[slot + 'Stamp'] = stamp;
      setSyncStatus('synced');
    }).catch(function () {
      setSyncStatus('offline');
    });
  }
  // Initial pull once local storage has loaded
  useEffect(function () {
    if (!loaded) return;
    fetch(SUPA_URL + '/rest/v1/' + SUPA_TABLE + '?id=in.(' + SUPA_ROW + ',' + SUPA_CRE + ',' + V1_MAIN + ',' + V1_CRE + ')&select=id,data,client,updated_at', {
      headers: SUPA_HDRS
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (rows) {
      var main = null,
        cre = null,
        v1m = null,
        v1c = null;
      (rows || []).forEach(function (row) {
        if (row.id === SUPA_ROW) main = row;
        if (row.id === SUPA_CRE) cre = row;
        if (row.id === V1_MAIN) v1m = row;
        if (row.id === V1_CRE) v1c = row;
      });
      if (main && main.data) {
        applyMain(main);
      } else if (v1m && v1m.data) {
        // bootstrap v2 from v1 cloud data
        var bd = Object.assign({}, v1m.data);
        bd.rots = wrapWeek(bd.rots || {});
        bd.notes = wrapWeek(bd.notes || {});
        applyMain({
          data: bd,
          updated_at: v1m.updated_at
        });
        pushRow(SUPA_ROW, JSON.stringify({
          rots: bd.rots,
          notes: bd.notes,
          rdcMI: bd.rdcMI || {},
          sentMap: bd.sentMap || {},
          dueOv: bd.dueOv || {},
          emails: bd.emails || {},
          snaps: {}
        }), 'main');
      } else {
        pushRow(SUPA_ROW, JSON.stringify(mainPayload()), 'main');
      }
      if (cre && cre.data) {
        applyCre(cre);
      } else if (v1c && v1c.data) {
        applyCre(v1c);
        pushRow(SUPA_CRE, JSON.stringify(v1c.data), 'cre');
      } else if (v1m && v1m.data && v1m.data.creatives) {
        applyCre({
          data: {
            creatives: v1m.data.creatives
          },
          updated_at: v1m.updated_at
        });
        pushRow(SUPA_CRE, JSON.stringify({
          creatives: v1m.data.creatives
        }), 'cre');
      } else {
        pushRow(SUPA_CRE, JSON.stringify(crePayload()), 'cre');
      }
      if (main || cre) setSyncStatus('synced');
      syncRef.current.ready = true;
    }).catch(function () {
      setSyncStatus('offline');
      syncRef.current.ready = false;
    });
  }, [loaded]);
  // Debounced push — main payload (rotations, RDC, notes, send state, emails)
  useEffect(function () {
    if (!loaded || !syncRef.current.ready) return;
    var json = JSON.stringify(mainPayload());
    if (canonJSON(JSON.parse(json)) === syncRef.current.mainJson) return;
    if (syncRef.current.mainTimer) clearTimeout(syncRef.current.mainTimer);
    syncRef.current.mainTimer = setTimeout(function () {
      pushRow(SUPA_ROW, json, 'main');
    }, 1500);
    return function () {
      if (syncRef.current.mainTimer) clearTimeout(syncRef.current.mainTimer);
    };
  }, [allRots, allNotes, rdcMI, usMI, usOn, usSplit, lfCamps, tcn, sen, sentMap, dueOv, emailConfig, snaps, loaded]);
  // Debounced push — creatives (separate channel so agency key-adds can't collide with rotation edits)
  useEffect(function () {
    if (!loaded || !syncRef.current.ready) return;
    var json = JSON.stringify(crePayload());
    if (canonJSON(JSON.parse(json)) === syncRef.current.creJson) return;
    if (syncRef.current.creTimer) clearTimeout(syncRef.current.creTimer);
    syncRef.current.creTimer = setTimeout(function () {
      pushRow(SUPA_CRE, json, 'cre');
    }, 1500);
    return function () {
      if (syncRef.current.creTimer) clearTimeout(syncRef.current.creTimer);
    };
  }, [creatives, loaded]);
  // Poll for remote changes on both rows
  useEffect(function () {
    if (!loaded) return;
    var iv = setInterval(function () {
      if (!syncRef.current.ready) return;
      fetch(SUPA_URL + '/rest/v1/' + SUPA_TABLE + '?id=in.(' + SUPA_ROW + ',' + SUPA_CRE + ',' + V1_MAIN + ',' + V1_CRE + ')&select=id,data,client,updated_at', {
        headers: SUPA_HDRS
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (rows) {
        (rows || []).forEach(function (row) {
          if (row.client === syncRef.current.client) return;
          if (row.id === SUPA_ROW && row.updated_at && row.updated_at > (syncRef.current.mainStamp || '')) {
            applyMain(row);
            setSyncStatus('synced');
          }
          if (row.id === SUPA_CRE && row.updated_at && row.updated_at > (syncRef.current.creStamp || '')) {
            applyCre(row);
            setSyncStatus('synced');
          }
        });
      }).catch(function () {});
    }, 12000);
    return function () {
      clearInterval(iv);
    };
  }, [loaded]);
  function importCreatives(e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      try {
        var d = JSON.parse(ev.target.result);
        var list = Array.isArray(d) ? d : d.creatives || [];
        if (!list.length) {
          zap('\u26A0 No creatives found in file');
          return;
        }
        var added = 0,
          updated = 0;
        setC(function (prev) {
          var next = prev.slice();
          list.forEach(function (item) {
            if (!item || !item.keyNumber) return;
            var nets = Object.assign({}, BLANK_NETS, item.nets || {});
            var idx = -1;
            for (var i = 0; i < next.length; i++) {
              if (next[i].keyNumber === item.keyNumber) {
                idx = i;
                break;
              }
            }
            if (idx >= 0) {
              next[idx] = Object.assign({}, next[idx], {
                title: item.title != null ? item.title : next[idx].title,
                dur: item.dur != null ? String(item.dur) : next[idx].dur,
                cat: CATS.indexOf(item.cat) >= 0 ? item.cat : next[idx].cat,
                air: item.air != null ? item.air : next[idx].air,
                end: item.end != null ? item.end : next[idx].end,
                nets: item.nets ? nets : next[idx].nets
              });
              updated++;
            } else {
              next.push({
                id: Date.now() + Math.floor(Math.random() * 100000),
                keyNumber: item.keyNumber,
                title: item.title || item.keyNumber,
                dur: String(item.dur || '30'),
                cat: CATS.indexOf(item.cat) >= 0 ? item.cat : 'Other',
                air: item.air || '',
                end: item.end || '',
                mat: item.mat || 'ok',
                nets: nets
              });
              added++;
            }
          });
          return next;
        });
        zap('\u2713 Imported \u2014 ' + added + ' added, ' + updated + ' updated (rotations untouched)');
      } catch (err) {
        zap('\u26A0 Could not read file \u2014 needs to be a creatives JSON');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }
  function addCreative() {
    var title = String(newC.title || '').trim();
    var key = String(newC.keyNumber || '').trim() || (libOutdoorOnly(newC) ? title : '');
    if (!key || !title) return;
    if (creatives.some(function (x) { return String(x.keyNumber || '').trim() === key; })) { zap('⚠ ' + key + ' is already in the Library'); return; }
    setC(function (p) {
      return p.concat([Object.assign({}, newC, {
        keyNumber: key,
        title: title,
        id: Date.now()
      })]);
    });
    setNewC(BLANK);
    setShowAdd(false);
    zap('✓ Creative added');
  }
  function updateCreativeField(id, field, value) {
    var oldKey = '';
    if (field === 'keyNumber') {
      for (var i = 0; i < creatives.length; i++) {
        if (creatives[i].id === id) {
          oldKey = creatives[i].keyNumber;
          break;
        }
      }
    }
    setC(function (p) {
      return p.map(function (x) {
        return x.id === id ? Object.assign({}, x, {
          [field]: value
        }) : x;
      });
    });
    if (field === 'keyNumber' && oldKey && oldKey !== value) {
      setRdcMI(function (prev) {
        var next = {};
        Object.keys(prev || {}).forEach(function (wk) {
          var week = prev[wk] || {},
            weekCopy = {};
          Object.keys(week).forEach(function (day) {
            var dayCopy = {};
            Object.keys(week[day] || {}).forEach(function (dp) {
              dayCopy[dp] = (week[day][dp] || []).map(function (sp) {
                return sp && sp.k === oldKey ? Object.assign({}, sp, {
                  k: value
                }) : sp;
              });
            });
            weekCopy[day] = dayCopy;
          });
          next[wk] = weekCopy;
        });
        return next;
      });
    }
  }
  function updateCreativeNetwork(id, net, checked) {
    setC(function (p) {
      return p.map(function (x) {
        if (x.id !== id) return x;
        var nets = Object.assign({}, BLANK_NETS, x.nets);
        nets[net] = checked;
        return Object.assign({}, x, {
          nets: nets
        });
      });
    });
  }
  var inp = {
    width: '100%',
    border: '1px solid #d1d5db',
    borderRadius: 5,
    padding: '5px 8px',
    fontSize: 12,
    boxSizing: 'border-box'
  };
  var editInp = {
    width: '100%',
    border: '1px solid #d1d5db',
    borderRadius: 4,
    padding: '3px 6px',
    fontSize: 11,
    boxSizing: 'border-box',
    backgroundColor: '#fff',
    color: '#111827'
  };
  var lbl = {
    fontSize: 10,
    fontWeight: 700,
    color: '#6b7280',
    marginBottom: 3,
    display: 'block',
    textTransform: 'uppercase',
    letterSpacing: '0.04em'
  };
  var curWeek = getCurWeek();
  var rdcDayData = curWeek[rdcDay] || {};
  var rdcDueDate = getDueDate(wc, DAYS.indexOf(rdcDay));
  return /*#__PURE__*/React.createElement("div", {
    className: "mi-shell",
    style: {
      marginLeft: SIDE_W,
      padding: '0 28px 32px',
      color: '#323338',
      minHeight: '100vh',
      boxSizing: 'border-box'
    }
  }, pbh('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '12px 24px', padding: '24px 0 16px', marginBottom: 20, borderBottom: '1px solid #e6e9ef' } },
    pbh('div', null,
      pbh('h1', { style: { fontSize: 28, fontWeight: 700, lineHeight: 1.15, color: '#111111', margin: 0 } }, (NAV_TABS.filter(function (t) { return t.k === tab; })[0] || { label: ({ send: 'Send', outputs: 'Outputs', email: 'Email' })[tab] || 'MI Planner' }).label)),
    pbh('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 } },
      flash && pbh('span', { role: 'status', style: { fontSize: 14, fontWeight: 700, padding: '6px 12px', backgroundColor: '#087A43', color: '#fff', borderRadius: 2 } }, flash),
      pbh('div', { title: 'Build date and time, confirms which version you are viewing', style: { display: 'flex', alignItems: 'center', gap: 8, height: 32, boxSizing: 'border-box', padding: '0 12px', border: '1px solid #d0d4e4', borderRadius: 4, fontSize: 13, color: '#676879', background: '#fff', fontVariantNumeric: 'tabular-nums' } },
        pbh('span', null, 'Build'), pbh('span', { style: { color: '#323338', fontWeight: 600 } }, BUILD), pbh('span', null, BUILD_TIME)))), pbh("div", {
    style: {
      position: 'fixed', left: 0, top: 0, bottom: 0, width: SIDE_W, zIndex: 20,
      display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 2,
      padding: sideMin ? '16px 8px' : '16px 12px', boxSizing: 'border-box', overflowY: 'auto', overflowX: 'hidden',
      background: '#ffffff', borderRight: '1px solid #d0d4e4'
    }
  }, pbh('div', { style: { position: 'relative', padding: sideMin ? '4px 0 12px' : '6px 10px 16px', marginBottom: 8, borderBottom: '1px solid #e6e9ef', minHeight: 32 } },
      sideMin ? null : pbh('div', { className: 'pb-wordmark', style: { fontSize: 18, fontWeight: 700, textTransform: 'uppercase', lineHeight: 1 } }, pbh('span', { style: { color: '#ed1b42' } }, 'Points'), pbh('span', { style: { color: '#323338' } }, 'bet')),
      sideMin ? null : pbh('div', { style: { fontSize: 13, color: '#676879', marginTop: 10 } }, 'Media workspace'),
      sideMin ? null : pbh('div', { style: { fontSize: 16, fontWeight: 600, color: '#323338', marginTop: 2 } }, 'MI Planner'),
      pbh('button', { onClick: function () { setSideMin(!sideMin); }, title: sideMin ? 'Show the menu' : 'Fold the menu to icons', style: { position: sideMin ? 'static' : 'absolute', top: 2, right: 0, margin: sideMin ? '0 auto' : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: sideMin ? '100%' : 28, height: 28, border: '1px solid #d0d4e4', background: '#fff', color: '#676879', borderRadius: 4, cursor: 'pointer', fontSize: 14, padding: 0 } }, sideMin ? '»' : '«')),
    NAV_TABS.filter(function (t) { return !t.hidden || tab === t.k; }).map(function (t) {
    var item = [t.k, t.label];
    return /*#__PURE__*/React.createElement("button", {
      key: item[0],
      className: 'mi-nav-btn' + (tab === item[0] ? ' active' : ''),
      onClick: function () {
        setTab(item[0]);
      },
      style: {
        display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: sideMin ? 'center' : 'flex-start', gap: 10,
        width: '100%', height: 40, boxSizing: 'border-box', padding: sideMin ? 0 : '0 8px',
        background: tab === item[0] ? '#F7F5F2' : 'transparent', border: 0, borderRadius: 0, boxShadow: tab === item[0] ? 'inset 4px 0 0 #ED1B42' : 'none',
        color: '#111111', fontWeight: tab === item[0] ? 700 : 400, fontSize: 15, lineHeight: 1,
        whiteSpace: 'nowrap', cursor: 'pointer', textAlign: 'left'
      }
      , title: item[1]
    }, pbh('span', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 24, flex: '0 0 48px' } }, navIcon(t, tab === item[0])), sideMin ? null : pbh('span', null, item[1]));
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 'auto',
      display: sideMin ? 'none' : 'flex',
      flexWrap: 'wrap',
      gap: 6,
      alignItems: 'center',
      padding: '12px 4px 4px',
      borderTop: '1px solid #e6e9ef'
    }
  }, /*#__PURE__*/React.createElement("span", {
    title: syncStatus === 'synced' ? 'Shared data is live — changes sync to everyone with the link' : syncStatus === 'saving' ? 'Saving to cloud…' : syncStatus === 'connecting' ? 'Connecting to cloud…' : 'Cloud sync unavailable — working locally only',
    style: {
      fontSize: 11,
      fontWeight: 700,
      padding: '3px 10px',
      borderRadius: 12,
      backgroundColor: syncStatus === 'synced' ? '#dcfce7' : syncStatus === 'saving' ? '#fef9c3' : syncStatus === 'connecting' ? '#f3f4f6' : '#fee2e2',
      color: syncStatus === 'synced' ? '#166534' : syncStatus === 'saving' ? '#854d0e' : syncStatus === 'connecting' ? '#6b7280' : '#991b1b'
    }
  }, syncStatus === 'synced' ? '● Synced' : syncStatus === 'saving' ? '● Saving…' : syncStatus === 'connecting' ? '● Connecting' : '● Local only'), /*#__PURE__*/React.createElement("button", {
    onClick: backupState,
    title: "Download a JSON backup of all planner data",
    style: {
      padding: '4px 10px',
      border: '1px solid #d1d5db',
      borderRadius: 5,
      background: '#fff',
      color: '#6b7280',
      fontSize: 11,
      cursor: 'pointer'
    }
  }, "Backup"), /*#__PURE__*/React.createElement("label", {
    style: {
      padding: '4px 10px',
      border: '1px solid #d1d5db',
      borderRadius: 5,
      background: '#fff',
      color: '#6b7280',
      fontSize: 11,
      cursor: 'pointer'
    }
  }, "Restore", /*#__PURE__*/React.createElement("input", {
    type: "file",
    accept: ".json",
    onChange: restoreState,
    style: {
      display: 'none'
    }
  })))), tab === 'resizer' && /*#__PURE__*/React.createElement("iframe", {
    src: "creative-resizer/index.html?embedded=1&v=5",
    title: "PointsBet Creative Resizer",
    allow: "clipboard-write",
    style: {
      display: 'block',
      width: '100%',
      height: 'calc(100vh - 118px)',
      minHeight: 720,
      border: 0,
      borderRadius: 8,
      background: '#f4f5f7'
    }
  }), tab === 'sports' && React.createElement(SportsCalendar, { wc: wc, setWC: setWC, creatives: creatives }), tab === 'ussports' && /*#__PURE__*/React.createElement(USSports, {
    wc: wc, setWc: setWC, fmt: fmt, creatives: creatives, isExpired: isExpired,
    US_SHOWTYPES: US_SHOWTYPES, US_SPORT_ORDER: US_SPORT_ORDER,
    CAT_COL: CAT_COL, stripDur: stripDur, DAYS: DAYS, DAY_L: DAY_L, getWeekDates: getWeekDates,
    isUsOn: isUsOn, toggleUsOn: toggleUsOn, usActiveShowtypes: usActiveShowtypes,
    daySplit: daySplit, setDaySplit: setDaySplit, daySections: daySections,
    usPct: usPct, setUsPctWithPair: setUsPctWithPair, usPoolTotal: usPoolTotal,
    usCopyBucket: usCopyBucket, usCopyDay: usCopyDay, usCopySection: usCopySection,
    usCreativesFor: usCreativesFor, exportUsXLSX: exportUsXLSX
  }), tab === 'sen' && /*#__PURE__*/React.createElement(SENTab, {
    sen: sen, setSen: setSen, creatives: creatives, zap: zap, getXLSX: getXLSX, setTab: setTab
  }), tab === 'outdoor' && /*#__PURE__*/React.createElement(LargeFormat, {
    camps: lfCamps, setCamps: setLfCamps, zap: zap, getXLSX: getXLSX, creatives: creatives, setTab: setTab, setPlatform: setPlatform
  }), tab === 'seven' && /*#__PURE__*/React.createElement(SevenEleven, {
    tcn: tcn, setTcn: setTcn, zap: zap, getXLSX: getXLSX
  }), tab === 'send' && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, "Week Commencing:"), /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: wc,
    onChange: function (e) {
      setWC(snapToSunday(e.target.value));
    },
    style: {
      border: '1px solid #d1d5db',
      borderRadius: 5,
      padding: '4px 8px',
      fontSize: 13
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: downloadICS,
    style: {
      backgroundColor: '#fff',
      color: '#1d4ed8',
      border: '1px solid #1d4ed8',
      borderRadius: 6,
      padding: '6px 14px',
      fontSize: 12,
      cursor: 'pointer',
      fontWeight: 700
    }
  }, "📅 Add deadlines to Outlook (.ics)"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: '#9ca3af'
    }
  }, "Reminders fire 1hr before each unsent deadline (9am on the due day).")), expiringThisWeek.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      backgroundColor: '#fffbeb',
      border: '1px solid #fde68a',
      borderRadius: 8,
      padding: '10px 14px',
      marginBottom: 14,
      fontSize: 12,
      color: '#92400e'
    }
  }, /*#__PURE__*/React.createElement("strong", null, "⚠ Expiring this week:"), " ", expiringThisWeek.map(function (c) {
    return c.keyNumber + ' (' + fmt(c.end) + ')';
  }).join(' · '), " — check replacements are booked before sending MIs."), /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      backgroundColor: '#fff',
      border: '1px solid #e5e7eb',
      borderRadius: 8
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: TH
  }, "Destination"), /*#__PURE__*/React.createElement("th", {
    style: TH
  }, "Send to"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      textAlign: 'center'
    }
  }, "Due"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      textAlign: 'center',
      width: 70
    }
  }, "Days before WC"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      textAlign: 'center'
    }
  }, "Status"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      width: 250
    }
  }))), /*#__PURE__*/React.createElement("tbody", null, SEND_ROWS.map(function (row) {
    var cfg = emailConfig[row.net] || {};
    var st = rowStatus(row);
    var sent = rowSent(row);
    return /*#__PURE__*/React.createElement("tr", {
      key: row.k,
      style: {
        borderTop: '1px solid #e5e7eb',
        backgroundColor: sent ? '#f8fafc' : '#fff'
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        fontWeight: 700,
        fontSize: 12
      }
    }, row.label), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        fontSize: 11,
        color: cfg.to ? '#374151' : '#dc2626'
      }
    }, cfg.to || 'No address set — add in Email Prep', function () {
      var pend = active.filter(function (c) {
        return c.nets && c.nets[row.net] && c.mat && c.mat !== 'ok';
      });
      return pend.length ? /*#__PURE__*/React.createElement("div", {
        style: {
          color: '#b45309',
          fontSize: 10,
          marginTop: 2
        }
      }, "⚠ ", pend.length, " key", pend.length > 1 ? 's' : '', " awaiting material: ", pend.map(function (c) {
        return c.keyNumber;
      }).join(', ')) : null;
    }()), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        textAlign: 'center',
        fontSize: 12
      }
    }, fmt(rowDue(row))), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: 0,
      max: 14,
      value: dueOv[row.k] != null ? dueOv[row.k] : row.defOff,
      onChange: function (e) {
        var v = e.target.value,
          k = row.k;
        setDueOv(function (p) {
          var u = Object.assign({}, p);
          u[k] = v;
          return u;
        });
      },
      style: {
        width: 46,
        textAlign: 'center',
        border: '1px solid #d1d5db',
        borderRadius: 4,
        padding: '2px',
        fontSize: 12
      }
    })), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 700,
        padding: '3px 10px',
        borderRadius: 12,
        backgroundColor: st.bg,
        color: st.co,
        whiteSpace: 'nowrap'
      }
    }, st.t)), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        textAlign: 'right',
        whiteSpace: 'nowrap'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function () {
        prepareEmail(row.net, {
          subset: row.subset,
          suffix: row.suffix,
          label: row.emailLabel,
          rowKey: row.k
        });
      },
      style: {
        backgroundColor: '#1d4ed8',
        color: '#fff',
        border: 'none',
        borderRadius: 5,
        padding: '5px 12px',
        fontSize: 11,
        cursor: 'pointer',
        fontWeight: 700,
        marginRight: 6
      }
    }, "✉ Export + Email"), /*#__PURE__*/React.createElement("button", {
      onClick: function () {
        toggleSent(row);
      },
      style: {
        backgroundColor: sent ? '#fff' : '#059669',
        color: sent ? '#6b7280' : '#fff',
        border: sent ? '1px solid #d1d5db' : 'none',
        borderRadius: 5,
        padding: '5px 12px',
        fontSize: 11,
        cursor: 'pointer',
        fontWeight: 700
      }
    }, sent ? 'Undo' : 'Mark sent'), snaps[wc] && snaps[wc][row.k] && /*#__PURE__*/React.createElement("button", {
      onClick: function () {
        setViewSnap({
          wc: wc,
          k: row.k,
          label: row.label
        });
      },
      title: "View what was sent",
      style: {
        marginLeft: 6,
        backgroundColor: '#fff',
        color: '#1d4ed8',
        border: '1px solid #bfdbfe',
        borderRadius: 5,
        padding: '5px 10px',
        fontSize: 11,
        cursor: 'pointer',
        fontWeight: 700
      }
    }, "🕓")));
  }))), viewSnap && function () {
    var sn = (snaps[viewSnap.wc] || {})[viewSnap.k];
    if (!sn) return null;
    return /*#__PURE__*/React.createElement("div", {
      onClick: function () {
        setViewSnap(null);
      },
      style: {
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: function (e) {
        e.stopPropagation();
      },
      style: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        width: 'min(560px,92vw)',
        maxHeight: '80vh',
        overflow: 'auto',
        boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 800,
        fontSize: 14
      }
    }, viewSnap.label, " — sent record"), /*#__PURE__*/React.createElement("button", {
      onClick: function () {
        setViewSnap(null);
      },
      style: {
        border: 'none',
        background: 'none',
        fontSize: 16,
        cursor: 'pointer',
        color: '#6b7280'
      }
    }, "✕")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: '#6b7280',
        marginBottom: 10
      }
    }, "WC ", fmt(viewSnap.wc), " · exported ", new Date(sn.at).toLocaleString(), sn.label ? ' · ' + sn.label : ''), /*#__PURE__*/React.createElement("table", {
      style: {
        width: '100%',
        borderCollapse: 'collapse',
        fontSize: 12
      }
    }, /*#__PURE__*/React.createElement("tbody", null, sn.lines.map(function (l, i) {
      return /*#__PURE__*/React.createElement("tr", {
        key: i,
        style: {
          borderTop: '1px solid #f3f4f6'
        }
      }, /*#__PURE__*/React.createElement("td", {
        style: {
          padding: '5px 8px',
          fontFamily: 'monospace',
          fontWeight: 700,
          fontSize: 11,
          whiteSpace: 'nowrap'
        }
      }, l.key), /*#__PURE__*/React.createElement("td", {
        style: {
          padding: '5px 8px',
          color: '#374151'
        }
      }, l.detail));
    }), !sn.lines.length && /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '8px',
        color: '#9ca3af'
      }
    }, "No rotation lines captured."))))));
  }(), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: '#9ca3af',
      marginTop: 10
    }
  }, "Sent status is tracked per week — change the WC date above to see another week's run sheet. Due dates default to the usual lead times (RDC Sun–Tue earlier per Racing.com's split delivery); adjust \"days before WC\" if a network changes its deadline.")), (tab === 'foxfooty' || tab === 'radio' || tab === 'tapt') && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(PlatformTabHeader, {
    tab: tab, planNet: planNet, setPlanNet: setPlanNet
  }), planNet === 'fox' ? /*#__PURE__*/React.createElement("div", {
    style: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12, padding: '10px 14px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 8, flexWrap: 'wrap' }
  }, /*#__PURE__*/React.createElement("div", { style: { flex: '1 1 280px' } },
    /*#__PURE__*/React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: '#1d4ed8', marginBottom: 2 } }, "\uD83D\uDCFA Fox Footy Spot-by-Spot Mapping"),
    /*#__PURE__*/React.createElement("div", { style: { fontSize: 11, color: '#1e40af' } }, "Upload Fox's clear .xlsx \u2014 the tool applies your Fox rotation % for this week to assign creatives spot-by-spot (matched by duration) and downloads a completed file.")),
    /*#__PURE__*/React.createElement("label", { style: { display: 'inline-block', backgroundColor: '#1d4ed8', color: '#fff', padding: '8px 14px', borderRadius: 6, cursor: 'pointer', fontSize: 12, fontWeight: 700 } }, "\uD83D\uDCC2 Upload & Generate",
      /*#__PURE__*/React.createElement("input", { type: "file", accept: ".xlsx,.xls", onChange: handleFoxUpload, style: { display: 'none' } }))
  ) : null, !loaded ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32,
      textAlign: 'center',
      color: '#9ca3af'
    }
  }, "Loading…") : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, "Week Commencing:"), /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: wc,
    onChange: function (e) {
      setWC(snapToSunday(e.target.value));
    },
    style: {
      border: '1px solid #d1d5db',
      borderRadius: 5,
      padding: '4px 8px',
      fontSize: 13
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: '#6b7280'
    }
  }, fmt(wc), " – ", fmt(wcEnd)), /*#__PURE__*/React.createElement("button", {
    onClick: function () { (planNet === 'fox' || planNet === 'espn') ? exportGridXLSX(planNet) : exportCSV(planNet); },
    style: {
      marginLeft: 'auto',
      padding: '5px 14px',
      border: 'none',
      borderRadius: 6,
      cursor: 'pointer',
      fontSize: 12,
      fontWeight: 700,
      backgroundColor: '#1d6f42',
      color: '#fff'
    }
  }, (planNet === 'fox' || planNet === 'espn') ? "\u2193 Export Excel" : "\u2193 Export CSV"), /*#__PURE__*/React.createElement("button", {
    onClick: clearAllocations,
    style: {
      marginLeft: 8,
      padding: '5px 14px',
      border: '1px solid ' + (confirmClear ? '#dc2626' : '#fca5a5'),
      borderRadius: 6,
      cursor: 'pointer',
      fontSize: 12,
      fontWeight: 600,
      backgroundColor: confirmClear ? '#dc2626' : '#fff5f5',
      color: confirmClear ? '#fff' : '#dc2626'
    }
  }, confirmClear ? '⚠ Confirm — cannot be undone' : '🗑 Clear All Allocations')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 5,
      marginBottom: 10,
      flexWrap: 'wrap'
    }
  }, [['● Active', '#fff', '#374151', '#e5e7eb'], ['⚠ Expiring', '#fef3c7', '#92400e', '#fde68a'], ['✕ Expired', '#f3f4f6', '#9ca3af', '#d1d5db'], ['◷ Not yet live', '#dbeafe', '#1e40af', '#bfdbfe'], ['● Amber = note', '#fffbeb', '#92400e', '#fde68a']].map(function (item) {
    return /*#__PURE__*/React.createElement("span", {
      key: item[0],
      style: {
        fontSize: 10,
        padding: '2px 8px',
        borderRadius: 10,
        backgroundColor: item[1],
        color: item[2],
        border: '1px solid ' + item[3]
      }
    }, item[0]);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      borderCollapse: 'collapse',
      fontSize: 12,
      width: '100%',
      tableLayout: 'fixed'
    }
  }, /*#__PURE__*/React.createElement("colgroup", null, /*#__PURE__*/React.createElement("col", {
    style: {
      width: 128
    }
  }), /*#__PURE__*/React.createElement("col", {
    style: {
      width: 175
    }
  }), /*#__PURE__*/React.createElement("col", {
    style: {
      width: 36
    }
  }), /*#__PURE__*/React.createElement("col", {
    style: {
      width: 66
    }
  }), /*#__PURE__*/React.createElement("col", {
    style: {
      width: 66
    }
  }), /*#__PURE__*/React.createElement("col", {
    style: {
      width: 62
    }
  }), DAYS.map(function (d) {
    return /*#__PURE__*/React.createElement("col", {
      key: d,
      style: {
        width: 52
      }
    });
  })), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: TH
  }, "Key Number"), /*#__PURE__*/React.createElement("th", {
    style: TH
  }, "Creative Title"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      textAlign: 'center'
    }
  }, "Dur"), /*#__PURE__*/React.createElement("th", {
    style: TH
  }, "Air Date"), /*#__PURE__*/React.createElement("th", {
    style: TH
  }, "End Date"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      textAlign: 'center',
      backgroundColor: '#e0f2fe',
      fontSize: 10,
      lineHeight: 1.2
    }
  }, "ALL", /*#__PURE__*/React.createElement("br", null), "WEEK %"), DAY_L.map(function (l, i) {
    return /*#__PURE__*/React.createElement("th", {
      key: l,
      style: {
        ...TH,
        textAlign: 'center',
        fontSize: 10,
        lineHeight: 1.2
      }
    }, l, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 400,
        color: '#6b7280'
      }
    }, fmtShort(weekDates[i] || '')));
  }))), /*#__PURE__*/React.createElement("tbody", null, Object.keys(grouped).length === 0 ? /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: 13,
    style: {
      textAlign: 'center',
      padding: 24,
      color: '#9ca3af'
    }
  }, "No active creatives for ", (NETS.find(function (n) {
    return n.k === planNet;
  }) || {
    label: planNet
  }).label, " this week.")) : /*#__PURE__*/React.createElement(PlannerRows, {
    grouped: grouped,
    weekDates: weekDates,
    rots: rots,
    notes: notes,
    planNet: planNet,
    activeNote: activeNote,
    setActiveNote: setActiveNote,
    setRots: setRots,
    setNotes: setNotes
  }), /*#__PURE__*/React.createElement("tr", {
    style: {
      borderTop: '2px solid #374151',
      backgroundColor: '#f9fafb'
    }
  }, /*#__PURE__*/React.createElement("td", {
    colSpan: 5,
    style: {
      ...TD,
      textAlign: 'right',
      fontWeight: 700,
      fontSize: 12
    }
  }, "TOTAL PER DAY"), /*#__PURE__*/React.createElement("td", {
    style: {
      ...TD,
      textAlign: 'center',
      color: '#cbd5e1',
      fontSize: 11
    }
  }, "—"), DAYS.map(function (day) {
    var t = dayTotals[day] || 0,
      s = totStyle(t);
    return /*#__PURE__*/React.createElement("td", {
      key: day,
      style: {
        ...TD,
        textAlign: 'center',
        fontWeight: 800,
        fontSize: 12,
        backgroundColor: s.bg,
        color: s.co
      }
    }, t > 0 ? t + '%' : '', t === 100 ? ' ✓' : '');
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 5,
      marginTop: 10,
      flexWrap: 'wrap'
    }
  }, DAY_L.map(function (l, i) {
    var t = dayTotals[DAYS[i]] || 0,
      s = totStyle(t);
    return /*#__PURE__*/React.createElement("div", {
      key: l,
      style: {
        padding: '5px 10px',
        borderRadius: 6,
        fontSize: 11,
        fontWeight: 700,
        backgroundColor: s.bg,
        color: s.co,
        border: '1px solid ' + s.bo
      }
    }, l, ": ", t > 0 ? t + '%' : '—', t === 100 ? ' ✓' : '');
  })))), tab === 'library' && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(PlatformBar, {
    lib: true,
    platform: platform,
    setPlatform: setPlatform,
    platformNets: platformNets
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700
    }
  }, "Creative Library ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: '#6b7280',
      fontWeight: 400
    }
  }, "(", creatives.length, " creatives", expiredCount > 0 && !showExpired ? ', ' + expiredCount + ' expired hidden' : '', ")")), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 12,
      color: '#6b7280',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: showExpired,
    onChange: function (e) {
      setShowExpired(e.target.checked);
    }
  }), "Show expired (", expiredCount, ")"), /*#__PURE__*/React.createElement("label", {
    style: {
      backgroundColor: '#059669',
      color: '#fff',
      border: 'none',
      borderRadius: 6,
      padding: '6px 14px',
      fontSize: 12,
      cursor: 'pointer',
      fontWeight: 700
    }
  }, "⬆ Import Keys", /*#__PURE__*/React.createElement("input", {
    type: "file",
    accept: ".json",
    onChange: importCreatives,
    style: {
      display: 'none'
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      if (!showAdd && platform === 'ooh') setNewC(Object.assign({}, BLANK, { dur: 'Static', cat: 'Other', mat: 'missing', nets: Object.assign({}, BLANK_NETS, { qms: true }) }));
      setShowAdd(function (v) {
        return !v;
      });
    },
    style: {
      backgroundColor: '#1d4ed8',
      color: '#fff',
      border: 'none',
      borderRadius: 6,
      padding: '6px 14px',
      fontSize: 12,
      cursor: 'pointer',
      fontWeight: 700
    }
  }, "+ Add Creative"))), showAdd && /*#__PURE__*/React.createElement("div", {
    style: {
      backgroundColor: '#f8fafc',
      border: '1px solid #e2e8f0',
      borderRadius: 8,
      padding: 14,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      marginBottom: 10
    }
  }, "New Creative", /*#__PURE__*/React.createElement("datalist", { id: 'mi-durs' }, ['15', '30', '45', '60', 'Static'].map(function (d) { return /*#__PURE__*/React.createElement("option", { key: d, value: d }); }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))',
      gap: 8,
      marginBottom: 8
    }
  }, [['Key Number', 'keyNumber', 'text'], ['Title', 'title', 'text'], ['Duration', 'dur', 'text']].map(function (f) {
    return /*#__PURE__*/React.createElement("div", {
      key: f[1]
    }, /*#__PURE__*/React.createElement("label", {
      style: lbl
    }, f[0]), /*#__PURE__*/React.createElement("input", {
      type: f[2],
      value: newC[f[1]],
      list: f[1] === 'dur' ? 'mi-durs' : undefined,
      placeholder: f[1] === 'keyNumber' && libOutdoorOnly(newC) ? 'Optional: blank uses the title' : f[1] === 'dur' ? '15, 30 or Static' : undefined,
      onChange: function (e) {
        var v = e.target.value,
          k = f[1];
        setNewC(function (p) {
          var u = Object.assign({}, p);
          u[k] = v;
          return u;
        });
      },
      style: inp
    }));
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "Category"), /*#__PURE__*/React.createElement("select", {
    value: newC.cat,
    onChange: function (e) {
      var v = e.target.value;
      setNewC(function (p) {
        return Object.assign({}, p, {
          cat: v
        });
      });
    },
    style: inp
  }, CATS.map(function (c) {
    return /*#__PURE__*/React.createElement("option", {
      key: c
    }, c);
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "Air Date"), /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: newC.air,
    onChange: function (e) {
      var v = e.target.value;
      setNewC(function (p) {
        return Object.assign({}, p, {
          air: v
        });
      });
    },
    style: inp
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "End Date (opt.)"), /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: newC.end,
    onChange: function (e) {
      var v = e.target.value;
      setNewC(function (p) {
        return Object.assign({}, p, {
          end: v
        });
      });
    },
    style: inp
  }))), PLATFORMS.map(function (plat) {
    return /*#__PURE__*/React.createElement("div", {
      key: plat.k,
      style: {
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        fontWeight: 700,
        color: '#6b7280',
        textTransform: 'uppercase',
        letterSpacing: '0.04em',
        marginBottom: 4
      }
    }, plat.label, " Networks"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 14,
        flexWrap: 'wrap'
      }
    }, NETS.filter(function (n) {
      return n.platform === plat.k;
    }).map(function (n) {
      return /*#__PURE__*/React.createElement("label", {
        key: n.k,
        style: {
          fontSize: 12,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 4
        }
      }, /*#__PURE__*/React.createElement("input", {
        type: "checkbox",
        checked: newC.nets[n.k] || false,
        onChange: function (e) {
          var v = e.target.checked,
            k = n.k;
          setNewC(function (p) {
            var nets = Object.assign({}, p.nets);
            nets[k] = v;
            return Object.assign({}, p, {
              nets: nets
            });
          });
        }
      }), n.label, n.geo ? /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 10,
          color: '#9ca3af',
          marginLeft: 2
        }
      }, "(", n.geo, ")") : null);
    })));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: addCreative,
    style: {
      backgroundColor: '#1d4ed8',
      color: '#fff',
      border: 'none',
      borderRadius: 6,
      padding: '5px 12px',
      fontSize: 12,
      cursor: 'pointer',
      fontWeight: 700
    }
  }, "Add"), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      setShowAdd(false);
    },
    style: {
      backgroundColor: '#fff',
      color: '#374151',
      border: '1px solid #d1d5db',
      borderRadius: 6,
      padding: '5px 12px',
      fontSize: 12,
      cursor: 'pointer'
    }
  }, "Cancel"))), CAT_ORDER.filter(function (cat) {
    return !!allGrouped[cat];
  }).map(function (cat) {
    return /*#__PURE__*/React.createElement("div", {
      key: cat,
      style: {
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '5px 10px',
        backgroundColor: CAT_COL[cat] + '18',
        borderLeft: '3px solid ' + CAT_COL[cat],
        borderRadius: '0 4px 4px 0',
        marginBottom: 5
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 800,
        color: CAT_COL[cat],
        textTransform: 'uppercase',
        letterSpacing: '0.05em'
      }
    }, cat), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: '#6b7280',
        marginLeft: 8
      }
    }, allGrouped[cat].length, " creative", allGrouped[cat].length !== 1 ? 's' : '')), /*#__PURE__*/React.createElement("table", {
      style: {
        width: '100%',
        borderCollapse: 'collapse',
        fontSize: 12
      }
    }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
      style: TH
    }, "Status"), /*#__PURE__*/React.createElement("th", {
      style: TH
    }, "Key Number"), /*#__PURE__*/React.createElement("th", {
      style: TH
    }, "Title"), /*#__PURE__*/React.createElement("th", {
      style: {
        ...TH,
        textAlign: 'center'
      }
    }, "Dur"), /*#__PURE__*/React.createElement("th", {
      style: TH
    }, "Air Date", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 400,
        color: '#9ca3af',
        fontSize: 9
      }
    }, "blank = always")), /*#__PURE__*/React.createElement("th", {
      style: TH
    }, "End Date", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 400,
        color: '#9ca3af',
        fontSize: 9
      }
    }, "blank = ongoing")), /*#__PURE__*/React.createElement("th", {
      style: {
        ...TH,
        textAlign: 'center'
      }
    }, "Material"), /*#__PURE__*/React.createElement("th", { style: TH }, "Note"), allPlatNets.map(function (n) {
      return /*#__PURE__*/React.createElement("th", {
        key: n.k,
        style: {
          ...TH,
          textAlign: 'center'
        }
      }, n.label);
    }), /*#__PURE__*/React.createElement("th", {
      style: TH
    }))), /*#__PURE__*/React.createElement("tbody", null, allGrouped[cat].map(function (c) {
      var ss = ST[cStatus(c)];
      return /*#__PURE__*/React.createElement("tr", {
        key: c.id,
        style: {
          backgroundColor: ss.bg,
          borderBottom: '1px solid #e5e7eb',
          color: ss.tx
        }
      }, /*#__PURE__*/React.createElement("td", {
        style: TD
      }, ss.badge ? /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 10,
          padding: '1px 6px',
          borderRadius: 8,
          backgroundColor: 'rgba(0,0,0,0.07)'
        }
      }, ss.badge) : /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 10,
          color: '#16a34a',
          fontWeight: 700
        }
      }, "● Active")), /*#__PURE__*/React.createElement("td", {
        style: {
          ...TD,
          padding: '4px 6px'
        }
      }, /*#__PURE__*/React.createElement("input", {
        type: "text",
        value: c.keyNumber,
        onChange: function (e) {
          updateCreativeField(c.id, 'keyNumber', e.target.value);
        },
        style: {
          ...editInp,
          fontFamily: 'monospace',
          fontWeight: 700
        }
      })), /*#__PURE__*/React.createElement("td", {
        style: {
          ...TD,
          padding: '4px 6px'
        }
      }, /*#__PURE__*/React.createElement("input", {
        type: "text",
        value: c.title,
        onChange: function (e) {
          updateCreativeField(c.id, 'title', e.target.value);
        },
        style: editInp
      })), /*#__PURE__*/React.createElement("td", {
        style: {
          ...TD,
          padding: '4px 6px',
          textAlign: 'center'
        }
      }, /*#__PURE__*/React.createElement("input", {
        type: "text",
        list: 'mi-durs',
        value: c.dur,
        onChange: function (e) {
          updateCreativeField(c.id, 'dur', e.target.value);
        },
        style: {
          ...editInp,
          width: 54,
          textAlign: 'center'
        }
      })), /*#__PURE__*/React.createElement("td", {
        style: {
          ...TD,
          padding: '4px 6px'
        }
      }, /*#__PURE__*/React.createElement("input", {
        type: "date",
        value: c.air,
        onChange: function (e) {
          updateCreativeField(c.id, 'air', e.target.value);
        },
        style: {
          ...editInp,
          width: 108
        }
      })), /*#__PURE__*/React.createElement("td", {
        style: {
          ...TD,
          padding: '4px 6px'
        }
      }, /*#__PURE__*/React.createElement("input", {
        type: "date",
        value: c.end,
        onChange: function (e) {
          updateCreativeField(c.id, 'end', e.target.value);
        },
        style: {
          ...editInp,
          width: 108
        }
      })), /*#__PURE__*/React.createElement("td", {
        style: {
          ...TD,
          padding: '4px 6px',
          textAlign: 'center'
        }
      }, /*#__PURE__*/React.createElement("select", {
        value: c.mat || 'ok',
        onChange: function (e) {
          updateCreativeField(c.id, 'mat', e.target.value);
        },
        style: {
          ...editInp,
          width: 96,
          backgroundColor: c.mat === 'missing' ? '#fee2e2' : c.mat === 'feeding' ? '#fef3c7' : '#f0fdf4',
          fontWeight: 600
        }
      }, /*#__PURE__*/React.createElement("option", {
        value: "ok"
      }, "Delivered"), /*#__PURE__*/React.createElement("option", {
        value: "feeding"
      }, "Feeding thru"), /*#__PURE__*/React.createElement("option", {
        value: "missing"
      }, "Not arrived"))), /*#__PURE__*/React.createElement("td", {
        style: { ...TD, padding: '4px 6px' }
      }, /*#__PURE__*/React.createElement("input", {
        type: "text",
        value: c.note || '',
        placeholder: 'Note (shows on all sheets)',
        onChange: function (e) { updateCreativeField(c.id, 'note', e.target.value); },
        style: { ...editInp, minWidth: 160 }
      })), allPlatNets.map(function (n) {
        return /*#__PURE__*/React.createElement("td", {
          key: n.k,
          style: {
            ...TD,
            textAlign: 'center'
          }
        }, /*#__PURE__*/React.createElement("input", {
          type: "checkbox",
          checked: !!(c.nets && c.nets[n.k]),
          onChange: function (e) {
            updateCreativeNetwork(c.id, n.k, e.target.checked);
          },
          "aria-label": n.label + ' network for ' + c.keyNumber
        }));
      }), /*#__PURE__*/React.createElement("td", {
        style: TD
      }, /*#__PURE__*/React.createElement("button", {
        onClick: function () {
          var id = c.id;
          setC(function (p) {
            return p.filter(function (x) {
              return x.id !== id;
            });
          });
        },
        style: {
          fontSize: 10,
          color: '#ef4444',
          background: 'none',
          border: 'none',
          cursor: 'pointer'
        }
      }, "Remove")));
    }))));
  })), tab === 'outputs' && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(PlatformBar, {
    platform: platform,
    setPlatform: setPlatform,
    platformNets: platformNets
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(NetToggle, {
    val: outNet,
    onChange: setOutNet,
    nets: platformNets
  }), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      var ok = (outNet === 'fox' || outNet === 'espn') ? exportGridXLSX(outNet) : exportCSV(outNet);
      if (ok) zap('✓ Exported ' + (NETS.find(function (n) {
        return n.k === outNet;
      }) || {
        label: outNet
      }).label);
    },
    style: {
      backgroundColor: '#059669',
      color: '#fff',
      border: 'none',
      borderRadius: 6,
      padding: '6px 14px',
      fontSize: 12,
      cursor: 'pointer',
      fontWeight: 700
    }
  }, (outNet === 'fox' || outNet === 'espn') ? "\u2193 Export Excel" : "\u2193 Export CSV"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: '#6b7280'
    }
  }, "WC: ", fmt(wc))), outNet === 'fox' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 12,
      padding: '10px 14px',
      backgroundColor: '#eff6ff',
      border: '1px solid #bfdbfe',
      borderRadius: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 280px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: '#1d4ed8',
      marginBottom: 2
    }
  }, "📺 Fox Footy Spot-by-Spot Mapping"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: '#1e40af'
    }
  }, "Upload Fox's clear .xlsx — the tool applies your Fox rotation % for this week to assign creatives spot-by-spot (matched by duration) and downloads a completed file.")), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-block',
      backgroundColor: '#1d4ed8',
      color: '#fff',
      padding: '8px 14px',
      borderRadius: 6,
      cursor: 'pointer',
      fontSize: 12,
      fontWeight: 700
    }
  }, "📂 Upload & Generate", /*#__PURE__*/React.createElement("input", {
    type: "file",
    accept: ".xlsx,.xls",
    onChange: handleFoxUpload,
    style: {
      display: 'none'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      backgroundColor: '#1d4ed8',
      color: '#fff',
      padding: '9px 14px',
      borderRadius: '6px 6px 0 0',
      fontSize: 13,
      fontWeight: 700
    }
  }, (NETS.find(function (n) {
    return n.k === outNet;
  }) || {
    label: outNet
  }).label, " — Material Instructions — WC ", fmt(wc)), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowX: 'auto'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      borderCollapse: 'collapse',
      fontSize: 12,
      border: '1px solid #e5e7eb',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: TH
  }, "Key Number"), /*#__PURE__*/React.createElement("th", {
    style: TH
  }, "Creative Title"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...TH,
      textAlign: 'center'
    }
  }, "Dur"), /*#__PURE__*/React.createElement("th", {
    style: TH
  }, "Category"), DAY_L.map(function (l, i) {
    return /*#__PURE__*/React.createElement("th", {
      key: l,
      style: {
        ...TH,
        textAlign: 'center',
        fontSize: 10,
        lineHeight: 1.2
      }
    }, l, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 400,
        color: '#6b7280'
      }
    }, fmtShort(weekDates[i] || '')));
  }))), /*#__PURE__*/React.createElement("tbody", null, outRows(outNet).length === 0 ? /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: 11,
    style: {
      textAlign: 'center',
      padding: 24,
      color: '#9ca3af'
    }
  }, "No creatives assigned this week.")) : outRows(outNet).map(function (r, i) {
    return /*#__PURE__*/React.createElement("tr", {
      key: r.id,
      style: {
        backgroundColor: i % 2 === 0 ? '#fff' : '#f9fafb',
        borderBottom: '1px solid #e5e7eb'
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        fontFamily: 'monospace',
        fontWeight: 700,
        fontSize: 11
      }
    }, r.keyNumber), /*#__PURE__*/React.createElement("td", {
      style: TD
    }, r.title), /*#__PURE__*/React.createElement("td", {
      style: {
        ...TD,
        textAlign: 'center'
      }
    }, ":", r.dur), /*#__PURE__*/React.createElement("td", {
      style: TD
    }, /*#__PURE__*/React.createElement(CatBadge, {
      cat: r.cat
    })), DAYS.map(function (day, di) {
      var en = dayEnabled(r, weekDates[di] || ''),
        v = getDR(r.id, outNet, day),
        note = getNote(r.id, day);
      return /*#__PURE__*/React.createElement("td", {
        key: day,
        style: {
          ...TD,
          textAlign: 'center',
          backgroundColor: en ? 'transparent' : '#f4f4f5'
        }
      }, en ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
        style: {
          fontWeight: v ? 700 : 400,
          color: v ? '#1d4ed8' : '#9ca3af'
        }
      }, v ? v + '%' : '0%'), note && /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 9,
          color: '#92400e',
          fontStyle: 'italic'
        }
      }, note)) : '—');
    }));
  }))))), tab === 'rdcmi' && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, "Week Commencing:"), /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: wc,
    onChange: function (e) {
      setWC(snapToSunday(e.target.value));
    },
    style: {
      border: '1px solid #d1d5db',
      borderRadius: 5,
      padding: '4px 8px',
      fontSize: 13
    }
  }), /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 11,
      color: '#6b7280',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: showExpired,
    onChange: function (e) {
      setShowExpired(e.target.checked);
    }
  }), "Show expired"), /*#__PURE__*/React.createElement("button", {
    onClick: rdcCopyFromLastWeek,
    style: {
      padding: '6px 14px',
      border: '1px solid #d1d5db',
      borderRadius: 6,
      cursor: 'pointer',
      fontSize: 12,
      fontWeight: 600,
      backgroundColor: '#fff',
      color: '#374151'
    }
  }, "⟲ Copy from Last Week"), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      exportRDCMI();
    },
    style: {
      backgroundColor: '#059669',
      color: '#fff',
      border: 'none',
      borderRadius: 6,
      padding: '6px 14px',
      fontSize: 12,
      cursor: 'pointer',
      fontWeight: 700
    }
  }, "↓ Full Week"), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      exportRDCMI(['sun', 'mon', 'tue'], 'Sun-Tue');
    },
    style: {
      backgroundColor: '#0369a1',
      color: '#fff',
      border: 'none',
      borderRadius: 6,
      padding: '6px 14px',
      fontSize: 12,
      cursor: 'pointer',
      fontWeight: 700
    }
  }, "↓ Sun–Tue"), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      exportRDCMI(['wed', 'thu', 'fri', 'sat'], 'Wed-Sat');
    },
    style: {
      backgroundColor: '#0369a1',
      color: '#fff',
      border: 'none',
      borderRadius: 6,
      padding: '6px 14px',
      fontSize: 12,
      cursor: 'pointer',
      fontWeight: 700
    }
  }, "↓ Wed–Sat"), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      exportRDCMI([rdcDay], DAY_L[DAYS.indexOf(rdcDay)]);
    },
    style: {
      backgroundColor: '#fff',
      color: '#0369a1',
      border: '1px solid #0369a1',
      borderRadius: 6,
      padding: '6px 14px',
      fontSize: 12,
      cursor: 'pointer',
      fontWeight: 700
    }
  }, "↓ ", DAY_L[DAYS.indexOf(rdcDay)], " only")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      borderBottom: '2px solid #e5e7eb',
      marginBottom: 16
    }
  }, DAYS.map(function (day, i) {
    return /*#__PURE__*/React.createElement("button", {
      key: day,
      onClick: function () {
        setRdcDay(day);
      },
      style: {
        padding: '6px 12px',
        border: 'none',
        background: 'none',
        cursor: 'pointer',
        fontSize: 12,
        fontWeight: rdcDay === day ? 700 : 400,
        color: rdcDay === day ? '#1d4ed8' : '#374151',
        borderBottom: rdcDay === day ? '2px solid #1d4ed8' : '2px solid transparent',
        marginBottom: -2,
        lineHeight: 1.3
      }
    }, DAY_L[i], /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontWeight: 400,
        color: '#6b7280'
      }
    }, fmtShort(weekDates[i] || '')));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: '#6b7280'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: '#374151'
    }
  }, "Due: "), fmtRDC(rdcDueDate)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: '#9ca3af'
    }
  }, "Copy all timeslots into ", DAY_L[DAYS.indexOf(rdcDay)], " from:"), /*#__PURE__*/React.createElement("select", {
    value: "",
    onChange: function (e) {
      if (e.target.value) {
        rdcCopyFromDay(rdcDay, e.target.value);
        e.target.value = '';
      }
    },
    style: {
      border: '1px solid #d1d5db',
      borderRadius: 5,
      padding: '4px 7px',
      fontSize: 11,
      backgroundColor: '#fff',
      color: '#374151',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "— another day —"), DAYS.map(function (d, i) {
    if (d === rdcDay) return null;
    var dd = rdcMI[wc] && rdcMI[wc][d] || {};
    var n = 0;
    Object.keys(dd).forEach(function (k) {
      n += (dd[k] || []).filter(function (s) {
        return !!s.k;
      }).length;
    });
    if (!n) return null;
    return /*#__PURE__*/React.createElement("option", {
      key: d,
      value: d
    }, DAY_L[i], " (", n, ")");
  })))), RDC_DAYPARTS.map(function (dp) {
    if (dp.daysOnly && !dp.daysOnly.includes(rdcDay)) return null;
    var spots = rdcDayData[dp.k] || [];
    var dpKey = dp.k;
    var copySources = RDC_DAYPARTS.filter(function (o) {
      if (o.k === dp.k) return false;
      if (o.daysOnly && !o.daysOnly.includes(rdcDay)) return false;
      var os = (rdcDayData[o.k] || []).filter(function (s) {
        return !!s.k;
      });
      return os.length > 0;
    }).map(function (o) {
      return {
        k: o.k,
        label: o.label,
        count: (rdcDayData[o.k] || []).filter(function (s) {
          return !!s.k;
        }).length
      };
    });
    return /*#__PURE__*/React.createElement(RdcDaySection, {
      key: dp.k,
      dp: dp,
      rdcDay: rdcDay,
      spots: spots,
      creatives: creatives,
      weekDates: weekDates,
      rdcCreatives: rdcCreatives,
      copySources: copySources,
      onCopyFrom: function (srcK) {
        rdcCopyFromDaypart(rdcDay, dpKey, srcK);
      },
      onAdd: function () {
        rdcAddSpot(rdcDay, dpKey);
      },
      onRemove: function (idx) {
        rdcRemoveSpot(rdcDay, dpKey, idx);
      },
      onKey: function (idx, newKey) {
        rdcUpdateKey(rdcDay, dpKey, idx, newKey);
      },
      onField: function (idx, field, val) {
        rdcUpdateField(rdcDay, dpKey, idx, field, val);
      }
    });
  })), tab === 'email' && /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 640
    }
  }, /*#__PURE__*/React.createElement(PlatformBar, {
    platform: platform,
    setPlatform: setPlatform,
    platformNets: platformNets
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(NetToggle, {
    val: emailNet,
    onChange: setEmailNet,
    nets: allPlatNets
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: '#6b7280'
    }
  }, "WC: ", fmt(wc))), emailNet === 'rdc' && /*#__PURE__*/React.createElement("div", {
    style: {
      backgroundColor: '#f0f9ff',
      border: '1px solid #bae6fd',
      borderRadius: 6,
      padding: '8px 12px',
      marginBottom: 12,
      fontSize: 12,
      color: '#0369a1'
    }
  }, "RDC uses the daypart MI format — \"Prepare Email\" exports the RDC MI (not a rotation CSV)."), !(emailConfig[emailNet] && emailConfig[emailNet].to) && /*#__PURE__*/React.createElement("div", {
    style: {
      backgroundColor: '#fffbeb',
      border: '1px solid #fde68a',
      borderRadius: 6,
      padding: '8px 12px',
      marginBottom: 12,
      fontSize: 12,
      color: '#92400e'
    }
  }, "⚠ No To address set — add one below."), /*#__PURE__*/React.createElement("div", {
    style: {
      backgroundColor: '#f0f9ff',
      border: '1px solid #bae6fd',
      borderRadius: 6,
      padding: '8px 12px',
      marginBottom: 14,
      fontSize: 12,
      color: '#0369a1'
    }
  }, /*#__PURE__*/React.createElement("strong", null, "[WC_DATE]"), " will be replaced with ", /*#__PURE__*/React.createElement("strong", null, fmt(wc)), ". Templates save automatically."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 12,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(ContactEditor, {
    net: emailNet,
    cfg: emailConfig[emailNet],
    onSave: function (to, cc) {
      var net = emailNet;
      setEmailConfig(function (p) {
        var u = Object.assign({}, p);
        u[net] = Object.assign({}, u[net]);
        u[net].to = to;
        u[net].cc = cc;
        return u;
      });
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "Subject"), /*#__PURE__*/React.createElement("input", {
    value: emailConfig[emailNet] && emailConfig[emailNet].subject || '',
    onChange: function (e) {
      var v = e.target.value,
        net = emailNet;
      setEmailConfig(function (p) {
        var u = Object.assign({}, p);
        u[net] = Object.assign({}, u[net]);
        u[net].subject = v;
        return u;
      });
    },
    style: inp
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: lbl
  }, "Body"), /*#__PURE__*/React.createElement("textarea", {
    value: emailConfig[emailNet] && emailConfig[emailNet].body || '',
    onChange: function (e) {
      var v = e.target.value,
        net = emailNet;
      setEmailConfig(function (p) {
        var u = Object.assign({}, p);
        u[net] = Object.assign({}, u[net]);
        u[net].body = v;
        return u;
      });
    },
    style: {
      ...inp,
      height: 140,
      resize: 'vertical',
      fontFamily: 'system-ui,sans-serif',
      lineHeight: 1.5
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      prepareEmail(emailNet);
    },
    style: {
      backgroundColor: '#1d4ed8',
      color: '#fff',
      border: 'none',
      borderRadius: 6,
      padding: '8px 18px',
      fontSize: 13,
      cursor: 'pointer',
      fontWeight: 700
    }
  }, "✉ Prepare Email & Download ", emailNet === 'rdc' ? 'RDC MI' : (emailNet === 'fox' || emailNet === 'espn') ? 'Excel' : 'CSV'), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      var net = emailNet;
      setEmailConfig(function (p) {
        var u = Object.assign({}, p);
        u[net] = Object.assign({}, DEFAULT_EMAILS[net]);
        return u;
      });
    },
    style: {
      backgroundColor: '#fff',
      color: '#6b7280',
      border: '1px solid #d1d5db',
      borderRadius: 6,
      padding: '8px 12px',
      fontSize: 12,
      cursor: 'pointer'
    }
  }, "Reset to default")), /*#__PURE__*/React.createElement("div", {
    style: {
      backgroundColor: '#fff',
      border: '1px solid #e5e7eb',
      borderRadius: 8,
      padding: 14,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: '#374151',
      marginBottom: 4,
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    }
  }, "Quick Rotation Change"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: '#9ca3af',
      marginBottom: 10
    }
  }, "Mid-week creative swap: tick the key numbers and send a \"rotate these evenly\" email to ", (NETS.find(function (n) {
    return n.k === emailNet;
  }) || {
    label: emailNet
  }).label, "."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 4,
      maxHeight: 220,
      overflow: 'auto',
      marginBottom: 10
    }
  }, active.filter(function (c) {
    return c.nets && c.nets[emailNet];
  }).sort(function (a, b) {
    var ai = CAT_ORDER.indexOf(a.cat),
      bi = CAT_ORDER.indexOf(b.cat);
    if (ai !== bi) return ai - bi;
    return a.keyNumber < b.keyNumber ? -1 : 1;
  }).map(function (c) {
    return /*#__PURE__*/React.createElement("label", {
      key: c.keyNumber,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 12,
        cursor: 'pointer',
        padding: '2px 4px'
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: !!rotSel[c.keyNumber],
      onChange: function (e) {
        var k = c.keyNumber,
          v = e.target.checked;
        setRotSel(function (p) {
          var u = Object.assign({}, p);
          u[k] = v;
          return u;
        });
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'monospace',
        fontWeight: 700,
        fontSize: 11
      }
    }, c.keyNumber), /*#__PURE__*/React.createElement(CatBadge, {
      cat: c.cat
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        color: '#6b7280'
      }
    }, stripDur(c.title), " :", c.dur));
  })), /*#__PURE__*/React.createElement("button", {
    onClick: sendRotationEmail,
    style: {
      backgroundColor: '#111827',
      color: '#fff',
      border: 'none',
      borderRadius: 6,
      padding: '7px 16px',
      fontSize: 12,
      cursor: 'pointer',
      fontWeight: 700
    }
  }, "✉ Send Rotation Update")), /*#__PURE__*/React.createElement("div", {
    style: {
      backgroundColor: '#f9fafb',
      border: '1px solid #e5e7eb',
      borderRadius: 8,
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: '#374151',
      marginBottom: 10,
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    }
  }, "Preview"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      display: 'grid',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#6b7280',
      fontWeight: 600
    }
  }, "To: "), emailConfig[emailNet] && emailConfig[emailNet].to || /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#d1d5db'
    }
  }, "Not set")), emailConfig[emailNet] && emailConfig[emailNet].cc && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#6b7280',
      fontWeight: 600
    }
  }, "CC: "), emailConfig[emailNet].cc), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#6b7280',
      fontWeight: 600
    }
  }, "Subject: "), /*#__PURE__*/React.createElement("strong", null, (emailConfig[emailNet] && emailConfig[emailNet].subject || '').replace(/\[WC_DATE\]/g, fmt(wc)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      paddingTop: 10,
      borderTop: '1px solid #e5e7eb',
      whiteSpace: 'pre-wrap',
      fontSize: 12,
      color: '#374151',
      lineHeight: 1.6
    }
  }, (emailConfig[emailNet] && emailConfig[emailNet].body || '').replace(/\[WC_DATE\]/g, fmt(wc)))))), foxModal && /*#__PURE__*/React.createElement("div", {
    onClick: function () {
      setFoxModal(null);
    },
    style: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: function (e) {
      e.stopPropagation();
    },
    style: {
      backgroundColor: '#fff',
      borderRadius: 10,
      maxWidth: 520,
      width: '100%',
      maxHeight: '80vh',
      overflow: 'auto',
      boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 18px',
      borderBottom: '1px solid #e5e7eb',
      fontSize: 14,
      fontWeight: 800,
      color: '#111827'
    }
  }, foxModal.title), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 18px',
      fontSize: 13,
      color: '#374151',
      lineHeight: 1.5
    }
  }, foxModal.body), foxModal.issues && foxModal.issues.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 18px 14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: '#92400e',
      marginBottom: 6,
      textTransform: 'uppercase',
      letterSpacing: '0.04em'
    }
  }, "Unassigned"), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      paddingLeft: 18,
      fontSize: 12,
      color: '#92400e'
    }
  }, foxModal.issues.map(function (it, i) {
    return /*#__PURE__*/React.createElement("li", {
      key: i,
      style: {
        marginBottom: 3
      }
    }, it);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 18px',
      borderTop: '1px solid #e5e7eb',
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      setFoxModal(null);
    },
    style: {
      backgroundColor: '#1d4ed8',
      color: '#fff',
      border: 'none',
      borderRadius: 6,
      padding: '7px 18px',
      fontSize: 13,
      cursor: 'pointer',
      fontWeight: 700
    }
  }, "Got it")))));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
