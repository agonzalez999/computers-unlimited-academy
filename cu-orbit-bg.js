/* CU Rising Sparks background — Synthetic Intelligence, deliberately engineered.
   Shared by every Computers Unlimited page. No dependencies.
   Rising Sparks (#6) chosen by Anthony, Dec 27, 2026: gentle small
   embers rising, far less distracting than the Orbit Rings it replaces.
   File name and canvas id stay cu-orbit-bg so every page's existing
   script tag keeps working with no other change. */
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
    'html{background:#0a120a!important}' +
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
    sharpLinksCss() +
    slowThinkingCss() +
    drawerSharpCss();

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
  /* Ask Sparky drawer, dark + sharp (Anthony, Dec 27, 2026 screenshot:
     "Ask sparky is blurry"). Root cause: the drawer was a light
     off-white shell (#E9E7DF) and body text-shadow (set for legibility
     over the background) inherited into it — black blur smeared over
     near-black text on a bright box. Same fix family as merch cards:
     near-black surface, soft light text (never pure white), muted
     links/chips/input, and NO text-shadow/glow/filter anywhere in
     the drawer. !important because every page carries its own
     .console-* <style> after this head style. */
  function drawerSharpCss() {
    return '.console-drawer{background:#070b08!important;' +
      'border:1px solid rgba(168,198,134,.4)!important;' +
      'color:#d8ddd2!important;' +
      'box-shadow:0 12px 44px rgba(0,0,0,.65)!important;' +
      'text-shadow:none!important;filter:none!important;' +
      'backdrop-filter:none!important}' +
      '.console-drawer *{text-shadow:none!important;' +
      'filter:none!important;backdrop-filter:none!important}' +
      '.console-head{background:#0b100c!important;' +
      'border-bottom:1px solid rgba(168,198,134,.3)!important;' +
      'color:#d8ddd2!important}' +
      '.console-head button{color:#b9cfa5!important;' +
      'background:transparent!important;box-shadow:none!important}' +
      '.console-head button:hover,.console-head button:focus-visible{' +
      'background:#151d12!important;color:#d8e8c8!important;' +
      'box-shadow:0 0 0 1px rgba(168,198,134,.4)!important}' +
      '.console-head button.on{background:#1c2a18!important;' +
      'color:#d8e8c8!important;' +
      'box-shadow:0 0 0 1px rgba(168,198,134,.6)!important}' +
      '.console-head .speak-state{color:#9db4a6!important}' +
      '.console-out{color:#d8ddd2!important;background:transparent!important}' +
      '.console-drawer p,.console-drawer li{color:#d8ddd2!important;' +
      'background:transparent!important;box-shadow:none!important}' +
      '.console-out .msg.bot{background:#10161c!important;' +
      'border:1px solid rgba(168,198,134,.28)!important;' +
      'color:#d8ddd2!important}' +
      '.console-out .msg.bot b{color:#b9cfa5!important}' +
      '.console-out .msg.user{background:#1c2a18!important;' +
      'border:1px solid rgba(168,198,134,.55)!important;' +
      'color:#d8e8c8!important}' +
      '.console-out .msg.typing{color:#9db4a6!important}' +
      '.console-out .msg.typing .think-line{color:#b9cfa5!important}' +
      '.console-out .msg.typing .think-line.dim{color:#8fa87e!important;' +
      'opacity:.85!important}' +
      '.console-drawer a{color:#aec6d4!important;' +
      'text-decoration:underline;text-underline-offset:3px;' +
      'text-decoration-color:rgba(168,198,134,.55);' +
      'background:transparent!important;box-shadow:none!important}' +
      '.console-drawer a:hover,.console-drawer a:focus-visible{' +
      'background:#10161c!important;color:#c7d6e2!important;' +
      'box-shadow:0 0 0 1px rgba(168,198,134,.4)!important;' +
      'text-decoration:underline}' +
      '.console-chip{background:#0b100c!important;color:#b9cfa5!important;' +
      'border:1px solid rgba(168,198,134,.5)!important;' +
      'box-shadow:none!important}' +
      '.console-chip:hover,.console-chip:focus-visible{' +
      'background:#151d12!important;color:#cfe0b8!important;' +
      'border-color:rgba(168,198,134,.75)!important;' +
      'box-shadow:0 0 0 1px rgba(168,198,134,.35)!important}' +
      '.console-in{border-top:1px solid rgba(168,198,134,.3)!important;' +
      'background:#070b08!important}' +
      '.console-prompt{color:#a8c686!important}' +
      '.console-in input{background:#0b100c!important;' +
      'border:1px solid rgba(168,198,134,.35)!important;' +
      'border-radius:8px;padding:7px 10px;color:#d8ddd2!important;' +
      'box-shadow:none!important}' +
      '.console-in input::placeholder{color:#8a9a8f!important;opacity:1}' +
      '.console-in input:focus-visible{outline:2px solid #a8c686!important;' +
      'outline-offset:1px}' +
      '.console-in button{color:#b9cfa5!important;' +
      'background:transparent!important;box-shadow:none!important}' +
      '.console-in button:hover,.console-in button:focus-visible{' +
      'background:#151d12!important;color:#d8e8c8!important}' +
      '.console-in button.listening{background:#1c2a18!important;' +
      'color:#d8e8c8!important;' +
      'box-shadow:0 0 0 1px rgba(168,198,134,.6)!important}' +
      '.console-foot{border-top:1px solid rgba(168,198,134,.3)!important;' +
      'background:#070b08!important;color:#9db4a6!important}' +
      '.console-foot a{color:#aec6d4!important}' +
      '.console-foot a:hover,.console-foot a:focus-visible{' +
      'color:#c7d6e2!important;background:#10161c!important}' +
      '.console-foot span{color:#9db4a6!important}' +
      '.console-fab{text-shadow:none!important;filter:none!important}' +
      '.console-fab:hover,.console-fab:focus-visible{' +
      'background:#151d12!important;color:#cfe0b8!important;' +
      'box-shadow:0 0 0 1px rgba(168,198,134,.5)!important}';
  }
  (document.head || document.documentElement).appendChild(style);
  /* Slow Sparky thinking (Anthony, Dec 27, 2026): double duration so
     the status lines are readable. Per-page drawer code (inside an
     IIFE, unreachable) cycles lines every 450ms with a .35s fade on 456
     pages; this shared override doubles the cycle and fade in one
     file instead of a 456-file upload. The 2500ms answer gate stays:
     lines now land at 0/900/1800ms, readable, answer not delayed. */
  function slowThinkingCss() {
    return '.msg.typing .think-line{animation-duration:.7s!important}';
  }
  (function slowThinking() {
    var nativeSetInterval = window.setInterval;
    window.setInterval = function (fn, delay) {
      if (delay === 450 && fn && fn.name === 'addLine') delay = 900;
      return nativeSetInterval.apply(window, [fn, delay].concat(
        Array.prototype.slice.call(arguments, 2)));
    };
  })();


  /* Plagiarism/originality + resources-used intercept (Anthony,
     Dec 27, 2026): the
     canonical brain on 456 pages now answers this, but live pages
     still carry the older brain until the next wave uploads them.
     This capture-phase intercept in the one shared file makes the
     answer live everywhere today: typed Ask Sparky questions about
     plagiarism/originality get the exact canonical answer, rendered
     as normal user/bot bubbles. Non-matching questions pass through
     untouched. Mic dictation calls the page's own send() directly
     and is not intercepted; the brain covers it after the wave. */
  (function cuPlagiarismIntercept() {
    var ANSWER = "Plain answer: <b>all 284 CU titles are original Computers Unlimited work</b> \u2014 <b>45 John Rucker books, 34 CU Guides, 130 Software School programs, 37 Track Mastery Books, and 38 companion workbooks</b>. They were <b>not copied or plagiarized</b> from other books or websites. They are produced with <b>Synthetic Intelligence assistance, and Anthony is accountable</b> for what carries the CU and John Rucker names. The novels are <b>fiction</b> \u2014 invented people and events. Where a guide, textbook, or lesson builds on established facts, standards, or public sources, <b>sources are cited where applicable</b> and the teaching is written in CU\u2019s own words. If you ever spot a passage you believe is copied or wrongly credited, email <b><a href=\"mailto:computersunlimited@atomicmail.io\">computersunlimited@atomicmail.io</a></b> with the title and page \u2014 Anthony will check it and correct it if needed. See <a href=\"terms.html\"><b>Terms of Use</b></a>.";
    var TRIGGERS = ['plagiar', 'plager', 'plagir', 'copied', 'copying',
      'stolen content', 'original work', 'is it original',
      'are they original', 'who wrote', 'ghostwritten', 'ai written',
      'written by ai', 'copyright'];

    var RES_ANSWER = "Plain answer: the <b>253 CU Academy courses and all 284 CU titles</b> \u2014 <b>45 John Rucker books, 34 CU Guides, 130 Software School programs, 37 Track Mastery Books, and 38 companion workbooks</b> \u2014 are built from <b>Anthony\u2019s direction and experience</b>, produced with <b>Synthetic Intelligence assistance, and Anthony is accountable</b> for what carries the CU and John Rucker names. For facts we go to <b>primary sources</b>: standards and official documentation \u2014 <b>NIST, CompTIA exam objectives, OWASP, MITRE ATT&amp;CK, W3C/WCAG, and IETF RFCs</b> \u2014 and the makers\u2019 own documentation and release notes: <b>Microsoft, Google/Android, Apple, Python, Linux, Intel, AMD, NVIDIA</b> and the like, plus regulators and published research where a subject calls for it. The course bibliographies are gathered in the <a href=\"library.html\"><b>Academy Library</b></a> \u2014 <b>2,707 works</b> cited across the Academy, linked out to libraries and publishers; we do not host copies. <b>No copied textbooks</b>: facts and standards are taught in CU\u2019s own words, with sources cited where applicable. Photographs are <b>licensed and credited</b> where they appear. Spot a source we should credit or correct? Email <b><a href=\"mailto:computersunlimited@atomicmail.io\">computersunlimited@atomicmail.io</a></b> with the title and page.";
    var RES_TRIGGERS = ['resources used', 'what resources', 'which resources', 'resources were used', 'sources used', 'what sources', 'which sources', 'sources were used', 'what did you use', 'what was used', 'what were used', 'references used', 'what references', 'bibliography', 'where did the material come', 'where does the material come', 'sources behind', 'resources behind', 'research behind', 'how were the courses made', 'how are the courses made', 'how did you make the courses', 'how were the books made', 'how were they made', 'what books did you use', 'textbooks used', 'based on what sources'];
    var PAIRS = { consoleInput: 'consoleOut', heroInput: 'heroOut',
      chatInput: 'chatLog' };
    var BUTTONS = { heroSend: 'heroInput', chatSend: 'chatInput' };
    function matches(text, list) {
      var c = String(text || '').toLowerCase();
      for (var i = 0; i < list.length; i++)
        if (c.indexOf(list[i]) !== -1) return true;
      return false;
    }
    function answerIn(input) {
      if (!input) return false;
      var answer = (String(input.value).toLowerCase().indexOf('news') === -1 &&
        matches(input.value, RES_TRIGGERS)) ? RES_ANSWER
        : matches(input.value, TRIGGERS) ? ANSWER : null;
      if (!answer) return false;
      var out = document.getElementById(PAIRS[input.id]);
      if (!out) return false;
      var q = input.value.trim();
      input.value = '';
      var u = document.createElement('div');
      u.className = 'msg user'; u.textContent = q;
      out.appendChild(u);
      var b = document.createElement('div');
      b.className = 'msg bot'; b.innerHTML = answer;
      out.appendChild(b);
      out.scrollTop = out.scrollHeight;
      return true;
    }
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || !e.target || !PAIRS[e.target.id]) return;
      if (answerIn(e.target)) {
        e.preventDefault(); e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      }
    }, true);
    document.addEventListener('click', function (e) {
      if (!e.target || !BUTTONS[e.target.id]) return;
      var input = document.getElementById(BUTTONS[e.target.id]);
      if (input && answerIn(input)) {
        e.preventDefault(); e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      }
    }, true);
  })();

  var canvas = document.createElement('canvas');
  canvas.id = 'cu-orbit-bg';
  canvas.setAttribute('aria-hidden', 'true');
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var W = 0, H = 0, DPR = 1, raf = 0, running = false;
  var reduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Rising Sparks: a modest field of small embers drifting upward.
     Low opacity, slow, no glow blast — background, never a show.
     Colors stay in the CU family: soft gold and muted volt. */
  var sparks = [];
  var lastT = 0;

  function seedSparks() {
    var count = Math.max(35, Math.min(90, Math.round(W * H / 20000)));
    sparks = [];
    for (var i = 0; i < count; i++) {
      sparks.push({
        x: Math.random() * W,
        y: Math.random() * H,
        len: 10 + Math.random() * 16,
        width: 1.2 + Math.random() * 1.2,
        tilt: -0.35 + Math.random() * 0.7,
        speed: 18 + Math.random() * 24,
        sway: 6 + Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.55 + Math.random() * 0.4,
        gold: Math.random() < 0.55
      });
    }
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    if (!sparks.length) seedSparks();
    if (reduced) draw(0);
  }

  function draw(t) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#0a120a';
    ctx.fillRect(0, 0, W, H);

    var dt = lastT ? Math.min(t - lastT, 0.05) : 0;
    lastT = t;

    sparks.forEach(function (sp) {
      if (!reduced && dt > 0) {
        sp.y -= sp.speed * dt;
        if (sp.y < -30) {
          sp.y = H + 4;
          sp.x = Math.random() * W;
        }
      }
      var x = sp.x + Math.sin(t * 0.35 + sp.phase) * sp.sway * 0.35;
      var twinkle = 0.85 + 0.15 * Math.sin(t * 0.8 + sp.phase * 2);
      /* Actual spark: short elongated streak angled upward, bright
         head fading into a trail below — not a round star dot. */
      var tailX = x - Math.sin(sp.tilt) * sp.len;
      var tailY = sp.y + Math.cos(sp.tilt) * sp.len;
      var color = sp.gold ? '#ffd24a' : '#d8ff6a';
      ctx.lineCap = 'round';
      ctx.shadowColor = color;
      ctx.shadowBlur = 6;
      ctx.globalAlpha = sp.alpha * twinkle * 0.35;
      ctx.strokeStyle = color;
      ctx.lineWidth = sp.width * 2.6;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(x, sp.y);
      ctx.stroke();
      ctx.shadowBlur = 3;
      ctx.globalAlpha = sp.alpha * twinkle;
      ctx.lineWidth = sp.width;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(x, sp.y);
      ctx.stroke();
      ctx.shadowBlur = 0;
    });
    ctx.globalAlpha = 1;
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

  /* Download links are not website links (Anthony, Dec 26, 2026):
     a download must never wear the "leaves CU" chip or ask for
     confirmation. Live pages still carry the older external-link
     guard inline (it appends span.cu-leaves, sets an "External
     link" title, and adds a click listener on the anchor that
     calls confirm()); the canonical guard already skips downloads,
     and this stripper covers live pages until they are re-uploaded.
     Same download test as the guard snippet. */
  var DOWNLOAD_EXT =
    /\.(exe|zip|msi|dmg|apk|pdf|pkg|deb|rpm|tar|gz|tgz|7z|rar|iso|img|epub|mobi|docx?|xlsx?|pptx?|csv|mp3|mp4|wav|mov)$/i;
  function isDownloadLink(a) {
    if (a.hasAttribute('download')) return true;
    var u;
    try { u = new URL(a.getAttribute('href') || '', location.href); }
    catch (e) { return false; }
    if (DOWNLOAD_EXT.test(u.pathname)) return true;
    if (u.hostname === 'github.com' &&
        /\/releases\/download\//.test(u.pathname)) return true;
    return u.hostname === 'objects.githubusercontent.com' ||
      u.hostname === 'release-assets.githubusercontent.com';
  }
  function stripDownloadChips() {
    try {
      document.querySelectorAll('a[href]').forEach(function (a) {
        if (!isDownloadLink(a)) return;
        a.querySelectorAll('.cu-leaves').forEach(function (chip) {
          chip.remove();
        });
        if (a.dataset && a.dataset.cuLeaves) delete a.dataset.cuLeaves;
        if (/^External link /.test(a.title || '')) a.removeAttribute('title');
      });
    } catch (e) { /* downloads still work without the strip */ }
  }
  /* Neutralize the guard's confirm: capture phase at document runs
     before the guard's listener on the anchor itself, so stopping
     propagation keeps confirm() from ever firing. Deliberately no
     preventDefault() — the download itself proceeds untouched. */
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest &&
      ev.target.closest('a[href]');
    if (a && isDownloadLink(a)) ev.stopPropagation();
  }, true);
  cuPrivacyWatch();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      stripDownloadChips();
      /* If a guard listener registered after ours, it marks on the
         same DOMContentLoaded; strip once more right after. */
      setTimeout(stripDownloadChips, 0);
    });
  } else {
    stripDownloadChips();
    setTimeout(stripDownloadChips, 0);
  }

  /* Affiliation line (Anthony, Dec 27, 2026): other businesses use
     this name too — say plainly, in every footer, that this
     Computers Unlimited is the independent Alabama one. */
  function affiliationFooter() {
    try {
      if (document.getElementById('cu-affiliation-line')) return;
      var el = document.createElement('div');
      el.id = 'cu-affiliation-line';
      el.textContent = 'Computers Unlimited \u2014 Alabama. ' +
        'Independent; not affiliated with other businesses using the same name.';
      el.style.cssText = 'display:block;width:fit-content;max-width:min(72ch,92%);' +
        'margin:10px auto 4px;padding:6px 12px;background:rgba(0,0,0,.84);' +
        'color:#9db4a6;font-size:.85em;line-height:1.45;text-align:center;' +
        'text-shadow:none;border-radius:6px';
      var si = document.createElement('div');
      si.id = 'cu-si-disclosure-line';
      si.textContent = 'Built with Synthetic Intelligence assistance, directed and owned by Anthony. ' +
        'Anthony is accountable for everything here \u2014 corrections welcome by email.';
      si.style.cssText = el.style.cssText;
      var footer = document.querySelector('footer');
      if (footer) { footer.appendChild(el); footer.appendChild(si); return; }
      var f = document.createElement('footer');
      f.appendChild(el);
      f.appendChild(si);
      document.body.appendChild(f);
    } catch (e) { /* footer line is clarity, never break the page */ }
  }

  /* Privacy scrub (Anthony, Dec 27, 2026): public CU = first name +
     Alabama only. Immediate DOM pass so any page not yet re-uploaded
     is covered live; observer catches Ask Sparky chat bubbles. */
  function cuPrivacyText(t) {
    return t
      .replace(/Anthony\s+(?:Wayne\s+)?Gonzalez/gi, 'Anthony')
      .replace(/Kyle\s+(?:Logan\s+)?Gonzalez/gi, 'Kyle')
      .replace(/Angelo\s+(?:Antonio\s+)?Gonzalez/gi, 'Angelo')
      .replace(/Vinemont\s*,\s*(?:Alabama|AL)\b/gi, 'Alabama')
      .replace(/Vinemont\s+Alabama\b/gi, 'Alabama')
      .replace(/Vinemont/gi, 'Alabama');
  }
  function cuPrivacyNode(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      var p = node.parentNode;
      if (p && /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) return;
      var v = cuPrivacyText(node.nodeValue || '');
      if (v !== node.nodeValue) node.nodeValue = v;
      return;
    }
    if (node.nodeType !== 1) return;
    if (/^(SCRIPT|STYLE)$/.test(node.nodeName)) return;
    if (node.nodeName === 'META' && node.getAttribute('content')) {
      var c = cuPrivacyText(node.getAttribute('content'));
      if (c !== node.getAttribute('content')) node.setAttribute('content', c);
    }
    if (node.getAttribute && node.getAttribute('title')) {
      var ti = cuPrivacyText(node.getAttribute('title'));
      if (ti !== node.getAttribute('title')) node.setAttribute('title', ti);
    }
    var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = w.nextNode())) cuPrivacyNode(n);
    var metas = node.querySelectorAll ? node.querySelectorAll('meta[content],[title]') : [];
    for (var i = 0; i < metas.length; i++) {
      var m = metas[i];
      if (m.nodeName === 'META') {
        var mc = cuPrivacyText(m.getAttribute('content') || '');
        if (mc !== m.getAttribute('content')) m.setAttribute('content', mc);
      }
      if (m.getAttribute('title')) {
        var mt = cuPrivacyText(m.getAttribute('title'));
        if (mt !== m.getAttribute('title')) m.setAttribute('title', mt);
      }
    }
  }
  function cuPrivacyScrub() {
    try {
      if (document.title) document.title = cuPrivacyText(document.title);
      if (document.documentElement) cuPrivacyNode(document.documentElement);
    } catch (e) { /* privacy scrub must never break the page */ }
  }
  var cuPrivacyObserver = null;
  function cuPrivacyWatch() {
    cuPrivacyScrub();
    if (cuPrivacyObserver || !window.MutationObserver || !document.body) return;
    cuPrivacyObserver = new window.MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        if (muts[i].type === 'characterData') cuPrivacyNode(muts[i].target);
        for (var j = 0; j < muts[i].addedNodes.length; j++) {
          cuPrivacyNode(muts[i].addedNodes[j]);
        }
      }
    });
    cuPrivacyObserver.observe(document.body, {
      childList: true, subtree: true, characterData: true
    });
  }


  function mount() {
    if (!document.body) return;
    cuPrivacyWatch();
    hugCenteredText();
    affiliationFooter();
    cuPrivacyScrub();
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
