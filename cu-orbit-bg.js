/* CU Orbit Rings background — Synthetic Intelligence, deliberately engineered.
   Shared by every Computers Unlimited page. No dependencies.
   Bright cut approved by Anthony, Dec 26, 2026. */
(function () {
  'use strict';
  if (window.__cuOrbitBg) return;
  window.__cuOrbitBg = true;

  var style = document.createElement('style');
  /* Text backing (Anthony, Dec 26, 2026): bright rings must never sit
     directly behind plain text — it blinds and kills readability.
     Plain text elements get a comfortable near-black backing; cards,
     panels, chips, buttons, nav, footer and the Sparky drawer already
     carry their own dark surfaces and are excluded to avoid double-boxing. */
  var EXCLUDED =
    ':not(header *):not(nav *):not(footer *)' +
    ':not([class*="card"] *):not([class*="panel"] *)' +
    ':not([class*="drawer"] *):not([class*="modal"] *)' +
    ':not([class*="chip"] *):not([class*="btn"] *)' +
    ':not([class*="button"] *):not([class*="box"] *)' +
    ':not([class*="tile"] *):not(.book *):not(.course *)' +
    ':not(.build *):not(.console-drawer *):not(.cu-fx-bar *)' +
    ':not([class*="card"]):not([class*="panel"]):not([class*="chip"])' +
    ':not([class*="btn"]):not([class*="button"]):not([class*="box"])' +
    ':not([class*="tile"]):not(.book):not(.course):not(.build)';
  var BACKING =
    'background:rgba(0,0,0,.84)!important;border-radius:10px;' +
    'box-shadow:0 0 0 2px rgba(0,0,0,.84);' +
    'text-shadow:0 1px 3px #000,0 0 8px rgba(0,0,0,.9)';
  style.textContent =
    'html{background:#020402!important}' +
    'body{background:transparent!important;' +
    'text-shadow:0 1px 3px #000,0 0 8px rgba(0,0,0,.9)}' +
    '#cu-orbit-bg{position:fixed;inset:0;width:100%;height:100%;z-index:-1;' +
    'pointer-events:none;display:block}' +
    /* paragraphs, list items, quotes, definitions, captions */
    'body :is(p,li,blockquote,dt,dd,figcaption,summary)' + EXCLUDED +
    ':not(li p):not(td p):not(th p):not(blockquote p)' +
    '{' + BACKING + ';padding:.45em .7em}' +
    /* headings: hug the words, never stretch a bar across the page */
    'body :is(h1,h2,h3,h4,h5,h6)' + EXCLUDED +
    '{' + BACKING + ';display:inline-block;max-width:100%;' +
    'padding:.18em .45em;text-shadow:0 2px 6px #000,0 0 14px rgba(0,0,0,.95)}' +
    /* table cells sit directly on the background too */
    'body :is(td,th)' + EXCLUDED +
    '{background:rgba(0,0,0,.84)!important;' +
    'text-shadow:0 1px 3px #000,0 0 8px rgba(0,0,0,.9)}' +
    /* nav and footer keep their own surfaces; shadow only for legibility */
    'header,nav,footer{text-shadow:0 2px 6px #000,0 0 14px rgba(0,0,0,.95)}' +
    mutedLinksCss();

  /* Muted links (Anthony, Dec 26, 2026): no super-bright volt/white
     links in page content or footer — they hurt his eyes. Same override
     as the bright-links wave, folded into this shared script so every
     page gets it. Dark backing, muted blue-green text, visited dimmer,
     hover/focus slightly lighter with no glow, chips/buttons stay dark.
     A body fallback covers pages with no <main>; card/tile/book/course/
     build links and heading-wrapping links are excluded from the plain
     rule so whole-card links keep their layout (no underline/padding),
     and nav/header/drawer keep their own styling. */
  function mutedLinksCss() {
    var safe =
      ':not([class*="card"]):not([class*="card"] *)' +
      ':not([class*="tile"]):not([class*="tile"] *)' +
      ':not(.book):not(.book *):not(.course):not(.course *)' +
      ':not(.build):not(.build *)' +
      ':not(:has(>h1)):not(:has(>h2)):not(:has(>h3)):not(:has(>h4))';
    var plain = [
      'main a:not(.btn-gold):not(.cu-chip-link):not(:has(>img))' + safe,
      'footer a:not(.btn-gold):not(.cu-chip-link):not(:has(>img))' + safe,
      'body a:not(.btn-gold):not(.cu-chip-link):not(:has(img))' +
        ':not(main *):not(footer *):not(header *):not(nav *)' +
        ':not(aside *):not([class*="drawer"] *):not([class*="modal"] *)' +
        ':not([class*="chip"]):not([class*="chip"] *)' +
        ':not([class*="btn"]):not([class*="btn"] *)' +
        ':not([class*="button"]):not([class*="button"] *)' +
        ':not([class*="box"]):not([class*="box"] *)' +
        ':not(.console-drawer *):not(.cu-fx-bar *)' + safe
    ];
    var chips = [
      'main a.cu-chip-link', 'main a.btn-gold',
      'footer a.cu-chip-link', 'footer a.btn-gold',
      'body a.cu-chip-link:not(main *):not(footer *):not(header *)' +
        ':not(nav *):not(aside *):not([class*="drawer"] *)',
      'body a.btn-gold:not(main *):not(footer *):not(header *)' +
        ':not(nav *):not(aside *):not([class*="drawer"] *)'
    ];
    function withPseudo(list, pseudo) {
      return list.map(function (s) { return s + pseudo; }).join(',');
    }
    return plain.join(',') +
      '{color:#aec6d4;background:rgba(0,0,0,.55);border-radius:6px;' +
      'padding-left:6px;padding-right:6px;text-decoration:underline;' +
      'text-decoration-color:rgba(168,198,134,.55);' +
      'text-underline-offset:3px;box-shadow:none;text-shadow:none}' +
      withPseudo(plain, ':visited') +
      '{color:#9db4a6;text-decoration-color:rgba(168,198,134,.45)}' +
      withPseudo(plain, ':hover') + ',' +
      withPseudo(plain, ':focus-visible') +
      '{color:#c7d6e2!important;background:#10161c!important;' +
      'text-decoration:underline;' +
      'text-decoration-color:rgba(168,198,134,.8);' +
      'box-shadow:0 0 0 1px rgba(168,198,134,.4);text-shadow:none}' +
      chips.join(',') +
      '{background:#0b100c!important;color:#b9cfa5!important;' +
      'border:1px solid rgba(168,198,134,.5);box-shadow:none;' +
      'text-shadow:none;text-decoration:none}' +
      withPseudo(chips, ':visited') + '{color:#a9c295!important}' +
      withPseudo(chips, ':hover') + ',' +
      withPseudo(chips, ':focus-visible') +
      '{background:#151d12!important;color:#cfe0b8!important;' +
      'border-color:rgba(168,198,134,.75);' +
      'box-shadow:0 0 0 1px rgba(168,198,134,.35);text-decoration:none}' +
      'main a:focus-visible,footer a:focus-visible,' +
      withPseudo(plain, ':focus-visible') + ',' +
      withPseudo(chips, ':focus-visible') +
      '{outline:2px solid #a8c686;outline-offset:2px}';
  }
  (document.head || document.documentElement).appendChild(style);

  var canvas = document.createElement('canvas');
  canvas.id = 'cu-orbit-bg';
  canvas.setAttribute('aria-hidden', 'true');
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var W = 0, H = 0, DPR = 1, raf = 0, running = false;
  var reduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ring: radius factor, tilt, rotation, electron speed, phase, color */
  var rings = [
    { r: 0.16, tilt: 0.38, rot: 0.00, speed: 0.90, phase: 0.0, gold: false },
    { r: 0.26, tilt: 0.38, rot: 0.62, speed: 0.79, phase: 2.0, gold: true },
    { r: 0.37, tilt: 0.38, rot: 1.24, speed: 0.68, phase: 4.0, gold: false },
    { r: 0.49, tilt: 0.38, rot: 1.86, speed: 0.58, phase: 6.0, gold: true },
    { r: 0.62, tilt: 0.38, rot: 2.48, speed: 0.47, phase: 8.0, gold: false }
  ];

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    if (reduced) draw(0);
  }

  function draw(t) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#020402';
    ctx.fillRect(0, 0, W, H);

    var cx = W * 0.5, cy = H * 0.42;
    var base = Math.max(W, H);

    /* radiant backdrop glow */
    var glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * 0.55);
    glow.addColorStop(0, 'rgba(200,255,0,0.30)');
    glow.addColorStop(0.4, 'rgba(255,190,60,0.14)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    /* radiant core */
    ctx.shadowBlur = 24;
    ctx.shadowColor = '#c8ff00';
    ctx.fillStyle = '#eaff8a';
    ctx.beginPath();
    ctx.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    rings.forEach(function (ring) {
      var radius = base * ring.r;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ring.rot + t * 0.05);
      ctx.scale(1, ring.tilt);

      /* thick glowing ring */
      ctx.shadowBlur = 16;
      ctx.shadowColor = ring.gold ? '#ffbe3c' : '#c8ff00';
      ctx.strokeStyle = ring.gold
        ? 'rgba(255,190,60,0.95)' : 'rgba(200,255,0,0.95)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();

      /* three electrons per ring */
      for (var e = 0; e < 3; e++) {
        var a = ring.phase + t * ring.speed + e * 2.1;
        var ex = Math.cos(a) * radius, ey = Math.sin(a) * radius;
        ctx.shadowBlur = 20;
        ctx.shadowColor = ring.gold ? '#ffbe3c' : '#c8ff00';
        ctx.fillStyle = e ? '#ffffff'
          : (ring.gold ? '#ffbe3c' : '#c8ff00');
        ctx.beginPath();
        ctx.arc(ex, ey, e ? 4 : 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.restore();
    });
  }

  function frame(now) {
    if (!running) return;
    draw(now / 1000);
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (running || reduced || document.hidden) return;
    running = true;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function mount() {
    if (!document.body) return;
    document.body.insertBefore(canvas, document.body.firstChild);
    resize();
    if (reduced) draw(0); else start();
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else start();
  });
  window.addEventListener('resize', resize);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
