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
    /* Paragraphs, list items, quotes, definitions, captions: backing
       hugs the text container (Anthony, Dec 26, 2026 correction) —
       fit-content width, readable line length cap, never a black bar
       stretching across the page. Centered text keeps/gets auto
       margins (hero rule below + hugCenteredText()). */
    'body :is(p,li,blockquote,dt,dd,figcaption,summary)' + EXCLUDED +
    ':not(li p):not(td p):not(th p):not(blockquote p)' +
    '{' + BACKING + ';padding:.45em .7em;width:fit-content;' +
    'max-width:min(72ch,100%);box-sizing:border-box}' +
    /* headings: hug the words, never stretch a bar across the page */
    'body :is(h1,h2,h3,h4,h5,h6)' + EXCLUDED +
    '{' + BACKING + ';display:inline-block;width:fit-content;' +
    'max-width:100%;box-sizing:border-box;' +
    'padding:.18em .45em;text-shadow:0 2px 6px #000,0 0 14px rgba(0,0,0,.95)}' +
    /* table cells sit directly on the background too */
    'body :is(td,th)' + EXCLUDED +
    '{background:rgba(0,0,0,.84)!important;' +
    'text-shadow:0 1px 3px #000,0 0 8px rgba(0,0,0,.9)}' +
    /* nav and footer keep their own surfaces; shadow only for legibility */
    'header,nav,footer{text-shadow:0 2px 6px #000,0 0 14px rgba(0,0,0,.95)}' +
    panelBackingCss() +
    mutedLinksCss() +
    currencyChipsCss() +
    darkCardsCss() +
    sharpLinksCss();

  /* Panel backing, hug-text edition (Anthony, Dec 26, 2026):
     "Black background only needs to be panel size behind text, not
     stretching across page." So NO dark slab on heroes or whole
     sections/articles — the earlier broad main-section rule and the
     hero dark base are REMOVED. Instead the text itself carries the
     backing, hugging its container: paragraphs/list items/quotes in
     heroes, .course and plain sections get fit-content near-black
     backing; headings inline-block fit-content. Real panels/cards
     (known list + generic panel/card/banner/box/tile/module with a
     direct text child) keep a dark background-COLOR base at their
     own panel size — color only, never the shorthand, so gradients
     a panel carries stay on top. Excluded: buttons/CTAs/chips,
     drawer/modal/lightbox, scenes/visuals/icons/badges/tickers.
     .merch-card/.atlas-card excluded here; darkCardsCss() owns them. */
  function panelBackingCss() {
    var dark = '{background-color:rgba(2,6,4,.88)!important}';
    var known =
      '.sample-banner,.prototype,' +
      '.warnbox,.okbox,.badbox,.cu-privacy,.next-panel,.diagram-page,' +
      '.healthy,.certificate,.gate-box,.story-panel,.course-panel,' +
      '.merch-panel,.atlas-panel,.panel,.cta,.module,.fps-card';
    var generic =
      ':is(div,section,article,aside):is(' +
      '[class*="panel"],[class*="card"],[class*="banner"],' +
      '[class*="box"],[class*="tile"],[class*="module"])' +
      ':has(>p,>h1,>h2,>h3,>h4,>ul,>ol,>blockquote,>dl,>table)' +
      ':not(.merch-card):not(.atlas-card)' +
      ':not([class*="cta"]):not([class*="btn"]):not([class*="chip"])' +
      ':not([class*="drawer"]):not([class*="modal"])' +
      ':not([class*="lightbox"]):not([class*="scene"])' +
      ':not([class*="visual"]):not([class*="ico"])' +
      ':not([class*="badge"]):not([class*="ticker"])';
    /* Text-level backing inside heroes / .course / plain sections and
       articles — the places plain-text backing used to exclude
       (header *, .course *), which left rings naked behind words.
       Panels/cards/boxes inside them already carry dark surfaces, so
       their inner text is excluded to avoid double-boxing. */
    var textScope =
      ':is(.hero,header:has(h1):not(:has(nav)),[class*="hero"],' +
      '.page-head,.course,main section,main article)';
    var textExclude =
      ':not([class*="card"] *):not([class*="panel"] *)' +
      ':not([class*="box"] *):not([class*="tile"] *)' +
      ':not(.book *):not(.build *):not(nav *)' +
      ':not([class*="drawer"] *):not([class*="modal"] *)' +
      ':not([class*="chip"] *):not([class*="btn"] *)' +
      ':not(.merch-card *):not(.atlas-card *)';
    return known + dark + generic + dark +
      textScope + ' :is(p,li,blockquote,dt,dd,figcaption,summary)' +
      textExclude +
      ':not(li p):not(td p):not(th p):not(blockquote p)' +
      '{' + BACKING + ';padding:.45em .7em;width:fit-content;' +
      'max-width:min(72ch,100%);box-sizing:border-box}' +
      /* hero text is centered by design: auto margins center the
         hugged backing box, not a full-width bar */
      ':is(.hero,header:has(h1):not(:has(nav)),[class*="hero"],' +
      '.page-head) :is(p,li,blockquote)' + textExclude +
      '{margin-left:auto;margin-right:auto}' +
      /* headings in those scopes hug their words too */
      textScope + ' :is(h1,h2,h3,h4,h5,h6)' + textExclude +
      '{' + BACKING + ';display:inline-block;width:fit-content;' +
      'max-width:100%;box-sizing:border-box;padding:.18em .45em;' +
      'text-shadow:0 2px 6px #000,0 0 14px rgba(0,0,0,.95)}';
  }

  /* Currency chips (Anthony, Dec 26, 2026): the USD/EUR/GBP/CAD/AUD/MXN
     chips were raw volt outlines with a solid volt selected state —
     same ow as the bright links. Muted exactly like the link chips:
     dark surface, soft green text, quiet border, no glow; selected
     chip a step lighter, still muted. !important because each selling
     page carries its own .cu-fx <style> block in the body, after this
     script's head style. */
  function currencyChipsCss() {
    return '.cu-fx-bar{background-color:rgba(2,6,4,.92)!important;' +
      'border-color:rgba(168,198,134,.45)!important;' +
      'box-shadow:none!important}' +
      '.cu-fx-chip{background:#0b100c!important;color:#b9cfa5!important;' +
      'border:1px solid rgba(168,198,134,.5)!important;' +
      'box-shadow:none!important;text-shadow:none!important}' +
      '.cu-fx-chip[aria-pressed="true"]{background:#1c2a18!important;' +
      'color:#d8e8c8!important;' +
      'border-color:rgba(168,198,134,.85)!important}' +
      '.cu-fx-chip:hover{background:#151d12!important;' +
      'color:#cfe0b8!important;' +
      'border-color:rgba(168,198,134,.75)!important}' +
      '.cu-fx-chip:focus-visible{outline:2px solid #a8c686!important;' +
      'outline-offset:2px}';
  }

  /* Dark product/atlas cards (Anthony, Dec 26, 2026): merch cards were
     near-white (#eef3e8) with dark text — too bright, text blurry for
     him. Same near-black surface as the rest of CU, soft light text
     (never pure white), muted green prices, muted links, dark frame
     around the product photo (photo itself untouched, product stays
     visible). Atlas cards are already dark on screen; their white
     variant is @media print only, so screen rules reinforce the dark
     card and print keeps white paper. !important because the merch
     pages carry their own .merch-* <style> after this head style. */
  function darkCardsCss() {
    return '@media screen{' +
      '.merch-card{background:#070b08!important;' +
      'border:1px solid rgba(168,198,134,.35)!important;' +
      'color:#d8ddd2!important;' +
      'box-shadow:0 10px 26px rgba(0,0,0,.55)!important;' +
      'text-shadow:none!important}' +
      '.merch-card h3{color:#d8ddd2!important;text-shadow:none!important}' +
      '.merch-card p{color:#c3cedb!important;text-shadow:none!important;' +
      'background:transparent!important;box-shadow:none!important}' +
      '.merch-card .merch-design{color:#b9cfa5!important}' +
      '.merch-card .merch-price{color:#a8c686!important;' +
      'text-shadow:none!important}' +
      '.merch-card .merch-link{color:#aec6d4!important;' +
      'text-decoration:underline;text-underline-offset:3px;' +
      'text-decoration-color:rgba(168,198,134,.55);' +
      'background:transparent!important;box-shadow:none!important;' +
      'text-shadow:none!important}' +
      '.merch-card .merch-link:hover,' +
      '.merch-card .merch-link:focus-visible{color:#c7d6e2!important;' +
      'background:#10161c!important;' +
      'text-decoration-color:rgba(168,198,134,.8)}' +
      '.merch-card .merch-link:focus-visible{' +
      'outline:2px solid #a8c686!important;outline-offset:2px}' +
      /* dark frame; the product photo inside is not recoloured */
      '.merch-card .merch-product{background:#0b100c!important;' +
      'border:1px solid rgba(168,198,134,.3)!important;padding:6px;' +
      'box-shadow:none!important}' +
      '.merch-card .merch-product img{border-radius:8px}' +
      '.merch-card .merch-product:hover,' +
      '.merch-card .merch-product:focus-visible{' +
      'border-color:rgba(168,198,134,.7)!important;' +
      'box-shadow:0 0 0 1px rgba(168,198,134,.35)!important}' +
      /* atlas: already dark on screen — lock it in, soften text */
      '.atlas-card{background:#070b10!important;' +
      'border-color:#26313d!important;color:#c3cedb!important;' +
      'box-shadow:none!important;text-shadow:none!important}' +
      '.atlas-card h3{color:#d8ddd2!important;text-shadow:none!important}' +
      '.atlas-card p{color:#c3cedb!important;text-shadow:none!important;' +
      'background:transparent!important;box-shadow:none!important}' +
      '.atlas-card a{color:#aec6d4!important;' +
      'text-decoration-color:rgba(168,198,134,.55);' +
      'text-shadow:none!important}' +
      '.atlas-card a:hover,.atlas-card a:focus-visible{' +
      'color:#c7d6e2!important;background:#10161c!important}' +
      '}';
  }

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
  /* Sharp links/buttons (Anthony, Dec 26, 2026): "Why are all links
     blurry for order by email on all guides?" Root cause: body and
     paragraph backing set a black text-shadow for legibility over
     the rings, and .course-cta order buttons inherited it — black
     blur smeared across the olive/volt button. Muted-link rules
     excluded card links and never covered .course-cta. Links and
     buttons carry their own surfaces, so no text-shadow ever, and
     no volt glow box-shadow / lift transform on CTA hover (both
     read as blur). Muted colours from mutedLinksCss() unchanged. */
  function sharpLinksCss() {
    return 'a,button,input[type="button"],input[type="submit"],' +
      '[class*="btn"],[class*="cta"],[class*="chip"]' +
      '{text-shadow:none!important}' +
      'a:hover,a:focus-visible,button:hover,button:focus-visible' +
      '{text-shadow:none!important}' +
      '.course-cta:hover,.course-cta:focus-visible,' +
      '.cta-btn:hover,.cta-btn:focus-visible,' +
      '.btn-gold:hover,.btn-gold:focus-visible,' +
      '.merch-cta:hover,.merch-cta:focus-visible,' +
      '.buy:hover,.buy:focus-visible,' +
      '.tool-link:hover,.tool-link:focus-visible' +
      '{box-shadow:0 0 0 1px rgba(168,198,134,.5)!important;' +
      'text-shadow:none!important;transform:none!important}';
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

  /* Fit-content backing boxes align left by default; where the text
     itself is centered, auto margins center the hugged box too. */
  function hugCenteredText() {
    try {
      var els = document.querySelectorAll(
        'main :is(p,blockquote),.hero :is(p,blockquote),' +
        'header :is(p,blockquote)');
      els.forEach(function (el) {
        if (el.closest('nav,[class*="drawer"],[class*="modal"],' +
            '[class*="card"],[class*="panel"]')) return;
        if (window.getComputedStyle(el).textAlign === 'center') {
          el.style.marginLeft = 'auto';
          el.style.marginRight = 'auto';
        }
      });
    } catch (e) { /* backing still works without centering */ }
  }

  function mount() {
    if (!document.body) return;
    hugCenteredText();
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
