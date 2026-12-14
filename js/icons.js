(function (root) {
  "use strict";

  function svg(inner) {
    return '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }

  var icons = {
    phone: svg('<rect x="20" y="6" width="24" height="52" rx="5"/><path d="M26 12h12"/><path d="M26 50h12"/><circle cx="32" cy="53" r="1.4"/>'),
    laptop: svg('<rect x="12" y="14" width="40" height="28" rx="3"/><path d="M6 48h52l-4-6H10z"/><path d="M27 45h10"/>'),
    aio: svg('<rect x="8" y="10" width="48" height="34" rx="3"/><path d="M26 44v6h12v-6"/><path d="M18 54h28"/>'),
    printer: svg('<path d="M18 22V8h28v14"/><rect x="10" y="22" width="44" height="24" rx="3"/><path d="M18 38h28v14H18z"/><path d="M44 29h4"/>'),
    mouse: svg('<rect x="20" y="10" width="24" height="42" rx="12"/><path d="M32 10v18"/><path d="M14 28h6"/><path d="M44 28h6"/>'),
    keyboard: svg('<rect x="6" y="20" width="52" height="26" rx="4"/><path d="M14 28h4M22 28h4M30 28h4M38 28h4M46 28h4M14 35h4M22 35h4M30 35h4M38 35h4M46 35h4M20 42h24"/>'),
    helmet: svg('<path d="M10 40c0-14 10-26 22-26s22 12 22 26"/><path d="M6 40h52l-3 7H9z"/><path d="M32 14v26"/><path d="M20 22l6 18"/><path d="M44 22l-6 18"/>'),
    gloves: svg('<path d="M22 56V32c0-3 2-5 5-5s5 2 5 5V18c0-3 2-5 5-5s5 2 5 5v14c0-3 2-5 5-5s5 2 5 5v18c0 4-3 6-7 6H26c-3 0-4-1-4-4z"/><path d="M17 30c-3-2-5-5-5-9"/>'),
    vest: svg('<path d="M24 8l-12 6-4 18h8l2-8v34h28V24l2 8h8l-4-18-12-6-4 6h-8z"/><path d="M18 34h28"/><path d="M18 42h28"/>'),
    boots: svg('<path d="M20 8h14v26l14 10c3 2 4 5 4 8v4H14V44c0-4 2-7 6-9z"/><path d="M14 50h38"/><path d="M20 18h14"/>'),
    medical: svg('<rect x="8" y="18" width="48" height="36" rx="5"/><path d="M24 18v-5h16v5"/><path d="M32 28v16"/><path d="M24 36h16"/>'),
    heart: svg('<path d="M32 54S10 40 10 25c0-8 6-13 13-13 5 0 8 2 9 5 1-3 4-5 9-5 7 0 13 5 13 13 0 15-22 29-22 29z"/><path d="M22 30h6l3-5 3 10 3-5h5"/>'),
    battery: svg('<rect x="12" y="20" width="36" height="24" rx="4"/><path d="M48 28h4v8h-4"/><path d="M24 28v8"/><path d="M32 28v8"/><path d="M40 28v8"/>'),
    speaker: svg('<rect x="10" y="20" width="44" height="24" rx="11"/><circle cx="24" cy="32" r="7"/><circle cx="41" cy="32" r="4"/><path d="M32 20v-6"/>'),
    vape: svg('<rect x="22" y="18" width="20" height="36" rx="4"/><path d="M28 18V8h8v10"/><path d="M26 34h12"/>'),
    box: svg('<path d="M32 6l24 13v26L32 58 8 45V19z"/><path d="M8 19l24 13 24-13"/><path d="M32 32v26"/>'),
    truck: svg('<path d="M6 18h30v24H6z"/><path d="M36 26h12l8 8v8H36z"/><circle cx="18" cy="46" r="5"/><circle cx="46" cy="46" r="5"/>'),
    clock: svg('<circle cx="32" cy="32" r="24"/><path d="M32 18v14l10 6"/>'),
    chat: svg('<path d="M10 12h44v28H30l-12 10V40H10z"/><path d="M20 24h24"/><path d="M20 32h16"/>'),
    download: svg('<path d="M32 8v30"/><path d="M20 28l12 12 12-12"/><path d="M10 48h44v8H10z"/>'),
    globe: svg('<circle cx="32" cy="32" r="24"/><path d="M8 32h48"/><path d="M32 8c8 8 8 40 0 48"/><path d="M32 8c-8 8-8 40 0 48"/>')
  };

  root.ICONS = icons;
  root.icon = function (name) { return icons[name] || icons.box; };
})(typeof window !== "undefined" ? window : globalThis);
