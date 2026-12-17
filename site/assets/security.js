/* More features section, redesigned as an animated bento using the 21st.dev
   "animated-bento-features" component. Keeps plan.video's content, type and
   palette, and mounts in place of the legacy React section. */
(function () {
  var ASSET = '/assets/security/';

  var FEATURES = {
    connect: { title: 'Bulk scheduling', desc: 'Schedule a batch of videos at once, captioned from one template.', href: '/features/bulk-scheduling', tint: '#f6d5d7' },
    performance: { title: 'Auto-schedule', desc: 'Set your posting times once, and each post takes the next free one.', href: '/features/posting-queue', tint: '#e3e1e2' },
    action: { title: 'Cross-posting', desc: 'One post to every network, each previewed and checked.', href: '/features/cross-posting', tint: '#f7f3e6' },
    assets: { title: 'Templates', desc: 'Reuse post templates, saved captions and hashtag sets.', href: '/features/templates', tint: '#f4f1c0' },
    flow: { title: 'Plugs', desc: 'Repost or reply under a post once it takes off.', href: '/features/plugs', tint: '#e2ddf9' }
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  /* --------------------------------- brand mark --------------------------------- */

  var MARK_PATH = 'M8 1.5h8A6.5 6.5 0 0 1 22.5 8v8a6.5 6.5 0 0 1-6.5 6.5H8A6.5 6.5 0 0 1 1.5 16V8A6.5 6.5 0 0 1 8 1.5Zm1.7 6.1c0-.7.8-1.2 1.4-.8l6.5 4.4c.6.4.6 1.2 0 1.6l-6.5 4.4c-.6.4-1.4-.1-1.4-.8V7.6Z';

  /* ---------------------------- 1 · bulk scheduling ----------------------------- */

  var APP_GLYPHS = [
    '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 5 23 21H5z" fill="none" stroke="#fb923c" stroke-width="2.6" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="11" cy="14" r="6.5" fill="#a78bfa"/><circle cx="17" cy="14" r="6.5" fill="#f472b6" fill-opacity=".85"/></svg>',
    '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 17c3.5-9 6.5-9 10 0s6.5 9 10 0" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="8.5" fill="none" stroke="#fbbf24" stroke-width="2.4"/><circle cx="14" cy="14" r="3.4" fill="#fbbf24"/></svg>',
    '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 5v18M5 14h18" stroke="#2dd4bf" stroke-width="3.2" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="6" y="6" width="7" height="7" rx="2" fill="#f87171"/><rect x="15" y="6" width="7" height="7" rx="2" fill="#f87171" fill-opacity=".55"/><rect x="6" y="15" width="7" height="7" rx="2" fill="#f87171" fill-opacity=".55"/><rect x="15" y="15" width="7" height="7" rx="2" fill="#f87171"/></svg>'
  ];

  function connectArt() {
    var tiles = '';
    for (var r = 0; r < 4; r++) {
      for (var i = 0; i < APP_GLYPHS.length; i++) tiles += '<span class="bf-tile">' + APP_GLYPHS[i] + '</span>';
    }
    return '<div class="bf-art bf-connect">' +
      '<div class="bf-connect-mask"><div class="bf-connect-inner"><div class="bf-connect-track" data-bf-anim>' + tiles + '</div></div></div>' +
      '<div class="bf-connect-center"><div class="bf-connect-core">' +
        '<span class="bf-halo bf-halo-1" data-bf-anim></span>' +
        '<span class="bf-halo bf-halo-2" data-bf-anim></span>' +
        '<div class="bf-accent-tile"><svg class="bf-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="' + MARK_PATH + '"/></svg></div>' +
      '</div></div></div>';
  }

  /* ------------------------------ 2 · auto-schedule ------------------------------ */

  function gaugeArt() {
    var cx = 130, cy = 132, r = 92, segs = 5, span = 180 / segs;
    function pt(deg, rad) {
      var a = (deg * Math.PI) / 180;
      return [+(cx + rad * Math.cos(a)).toFixed(2), +(cy + rad * Math.sin(a)).toFixed(2)];
    }
    var shades = ['#7063c6', '#8173e3', '#8b7cf2', '#a79bf5', '#c5bef9'];
    var segments = shades.map(function (color, i) {
      var p0 = pt(180 + i * span + 1.2, r), p1 = pt(180 + (i + 1) * span - 1.2, r);
      var lit = 0.12 * segs > i + 0.15;
      return '<path class="bf-seg" d="M' + p0[0] + ' ' + p0[1] + ' A' + r + ' ' + r + ' 0 0 1 ' + p1[0] + ' ' + p1[1] + '" fill="none" stroke="' + color + '" stroke-width="30" style="opacity:' + (lit ? 1 : 0.26) + '"/>';
    }).join('');
    var ticks = '';
    for (var i = 0; i < 13; i++) {
      var t0 = pt(180 + i * 15, 62), t1 = pt(180 + i * 15, i % 3 === 0 ? 54 : 58);
      ticks += '<line x1="' + t0[0] + '" y1="' + t0[1] + '" x2="' + t1[0] + '" y2="' + t1[1] + '" stroke="currentColor" stroke-opacity="' + (i % 3 === 0 ? 0.35 : 0.18) + '" stroke-width="1.4" stroke-linecap="round"/>';
    }
    return '<div class="bf-art bf-gauge">' +
      '<div class="bf-live"><span class="bf-live-dot"><i data-bf-anim></i><b></b></span>Queue live</div>' +
      '<div class="bf-gauge-badge">+2.2%</div>' +
      '<div class="bf-gauge-wrap"><svg viewBox="0 0 260 150" aria-hidden="true">' +
        segments +
        '<path d="M60 132 A70 70 0 0 1 200 132 Z" fill="#fffbf3" stroke="currentColor" stroke-opacity=".12" stroke-width="1"/>' +
        ticks +
        '<path d="M94 132 A36 36 0 0 1 166 132 Z" fill="#fffbf3" stroke="currentColor" stroke-opacity=".12" stroke-width="1"/>' +
        '<g transform="translate(130 132)">' +
          '<g class="bf-needle" style="transform:rotate(-68.4deg)"><path d="M-4.5 0 L-1 -84 Q0 -87 1 -84 L4.5 0 Z" fill="currentColor" fill-opacity=".88"/></g>' +
          '<circle r="9" fill="#fffbf3" stroke="currentColor" stroke-opacity=".8" stroke-width="3"/>' +
        '</g>' +
      '</svg></div></div>';
  }

  /* ------------------------------ 3 · cross-posting ------------------------------ */

  function actionArt() {
    return '<div class="bf-art bf-action">' +
      '<span class="bf-action-glow" data-bf-anim></span>' +
      '<div class="bf-action-core">' +
        '<span class="bf-ripple" data-bf-anim></span>' +
        '<div class="bf-action-btn" data-bf-anim>' +
          '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3.5" y="2.5" width="13" height="15" rx="2.5"/><path d="M7 7h6M7 10.5h6M7 14h3.5" stroke-linecap="round"/></svg>' +
          'Cross-post' +
        '</div>' +
        '<svg class="bf-cursor" data-bf-anim viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2.5 19.5 11l-6.8 1.9L10 19.8z" fill="#221b41" stroke="#fffbf3" stroke-width="1.6" stroke-linejoin="round"/></svg>' +
      '</div></div>';
  }

  /* -------------------------------- 4 · templates -------------------------------- */

  var COINS = [
    { x: -136, y: -86, size: 40, color: '#f59e0b', glyph: 'Aa', r: -12, d: 4.6 },
    { x: -84, y: -138, size: 34, color: '#0ea5e9', glyph: '@', r: 8, d: 5.4 },
    { x: -26, y: -124, size: 46, color: '#8b7cf2', glyph: '#', r: -4, d: 5 },
    { x: 36, y: -154, size: 38, color: '#ef4444', glyph: 'Tt', r: 10, d: 4.2 },
    { x: 88, y: -120, size: 42, color: '#8b5cf6', glyph: '{}', r: -8, d: 5.8 },
    { x: 140, y: -96, size: 34, color: '#475569', glyph: '/', r: 14, d: 4.9 }
  ];

  function assetsArt() {
    var coins = COINS.map(function (c, i) {
      var from = 'translate(' + (-c.x * 0.8) + 'px,' + (-c.y - 10) + 'px) scale(.25)';
      return '<div class="bf-coin-pos" style="left:' + (c.x - c.size / 2) + 'px;top:' + (c.y - c.size / 2) + 'px;width:' + c.size + 'px;height:' + c.size + 'px;--bf-delay:' + (0.35 + i * 0.09).toFixed(2) + 's;--bf-from:' + from + '">' +
        '<div class="bf-coin" data-bf-anim style="--bf-r:' + c.r + 'deg;font-size:' + (c.size * 0.46).toFixed(1) + 'px;background:radial-gradient(circle at 32% 26%,color-mix(in srgb,' + c.color + ' 70%,#fff),' + c.color + ' 58%,color-mix(in srgb,' + c.color + ' 78%,#000));animation:bf-float ' + c.d + 's ease-in-out ' + (-i * 0.7).toFixed(2) + 's infinite">' + c.glyph + '</div>' +
      '</div>';
    }).join('');
    return '<div class="bf-art bf-assets">' +
      '<div class="bf-assets-glow" data-bf-anim><span class="bf-ring bf-ring-1"></span><span class="bf-ring bf-ring-2"></span><span class="bf-ring bf-ring-3"></span></div>' +
      '<div class="bf-coins">' + coins + '</div>' +
      '<svg class="bf-box" viewBox="0 0 240 132" aria-hidden="true">' +
        '<defs><linearGradient id="bf-box-shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#221b41" stop-opacity=".015"/><stop offset="1" stop-color="#221b41" stop-opacity=".1"/></linearGradient></defs>' +
        '<g stroke="#221b41" stroke-opacity=".14" stroke-linejoin="round">' +
          '<path d="M52 30h136l10 18H42z" fill="#fffbf3"/><path d="M52 30h136l10 18H42z" fill="#000" fill-opacity=".14" stroke="none"/>' +
          '<path d="M42 48 16 40l12-20 24 10z" fill="#fffbf3"/><path d="M42 48 16 40l12-20 24 10z" fill="#221b41" fill-opacity=".04" stroke="none"/>' +
          '<path d="M198 48l28-14-14-20-24 16z" fill="#fffbf3"/><path d="M198 48l28-14-14-20-24 16z" fill="#221b41" fill-opacity=".03" stroke="none"/>' +
          '<rect x="42" y="48" width="156" height="86" fill="#fffbf3"/>' +
          '<rect x="42" y="48" width="156" height="86" fill="url(#bf-box-shade)" stroke="none"/>' +
        '</g>' +
      '</svg></div>';
  }

  /* ---------------------------------- 5 · plugs ---------------------------------- */

  var FLOW = [
    { chip: { x: 26, y: 50, w: 100, color: '#f59e0b' }, d: 'M126 62H150Q160 62 160 72V84Q160 94 170 94H196', dot: [126, 62] },
    { chip: { x: 316, y: 26, w: 108, color: '#f97316' }, d: 'M316 38H300Q290 38 290 48V78Q290 88 280 88H264', dot: [316, 38] },
    { chip: { x: 352, y: 96, w: 84, color: '#22c55e' }, d: 'M352 108H264', dot: [352, 108] },
    { chip: { x: 328, y: 160, w: 86, color: '#8b5cf6' }, d: 'M328 172H300Q290 172 290 162V138Q290 128 280 128H264', dot: [328, 172] },
    { chip: { x: 58, y: 150, w: 66, color: '#ef4444' }, d: 'M124 162H150Q160 162 160 152V132Q160 122 170 122H196', dot: [124, 162] },
    { d: 'M150 20H220Q230 20 230 30V74', dot: [150, 20] },
    { d: 'M84 108H196', dot: [84, 108] }
  ];
  var FLOW_LABELS = ['Reposts', 'Replies', 'First comment', 'Quote posts', 'Webhooks'];

  function flowArt() {
    var paths = FLOW.map(function (item, i) {
      return '<path d="' + item.d + '" fill="none" stroke="currentColor" stroke-opacity=".16" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path data-bf-anim d="' + item.d + '" fill="none" pathLength="100" stroke-width="2" stroke-linecap="round" stroke-dasharray="11 100" style="stroke:var(--bf-accent);animation:bf-dash ' + (2.6 + (i % 3) * 0.5) + 's linear ' + (-i * 0.55).toFixed(2) + 's infinite"/>' +
        '<circle cx="' + item.dot[0] + '" cy="' + item.dot[1] + '" r="3" fill="#fffbf3" stroke="currentColor" stroke-opacity=".3" stroke-width="1.5"/>';
    }).join('');
    var chips = FLOW.map(function (item, i) {
      if (!item.chip) return '';
      var c = item.chip;
      return '<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="24" rx="12" fill="#fffbf3"/>' +
        '<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="24" rx="12" fill="' + c.color + '" fill-opacity=".16"/>' +
        '<text x="' + (c.x + c.w / 2) + '" y="' + (c.y + 12.5) + '" text-anchor="middle" dominant-baseline="central" font-size="11.5" font-weight="500" font-family="Inter, Arial, sans-serif" style="fill:color-mix(in srgb,' + c.color + ' 66%,#221b41)">' + FLOW_LABELS[i] + '</text>';
    }).join('');
    return '<div class="bf-art bf-flow"><svg viewBox="0 0 460 210" aria-hidden="true">' +
      '<defs><linearGradient id="bf-flow-tile" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#aba1f6"/><stop offset=".55" stop-color="#8b7cf2"/><stop offset="1" stop-color="#1c143c"/></linearGradient></defs>' +
      paths + chips +
      '<rect data-bf-anim class="bf-flow-halo" x="184" y="62" width="92" height="92" rx="26" fill="#8b7cf2" fill-opacity=".16"/>' +
      '<rect x="196" y="74" width="68" height="68" rx="19" fill="url(#bf-flow-tile)"/>' +
      '<rect x="196.5" y="74.5" width="67" height="67" rx="18.5" fill="none" stroke="#fff" stroke-opacity=".4"/>' +
      '<svg x="210" y="88" width="40" height="40" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="' + MARK_PATH + '"/></svg>' +
      '</svg></div>';
  }

  /* ----------------------------------- section ----------------------------------- */

  var INBOX_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="4"/><path d="M3 9H21M3 12H8L10 15H14L16 12H21" stroke-linejoin="round"/></svg>';
  var ARROW_SVG = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 15V6M18 6H9M18 6L6.25 17.75" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function cardHtml(key, art, wide, index) {
    var f = FEATURES[key];
    return '<a class="bf-card bf-enter' + (wide ? ' bf-wide' : '') + '" href="' + esc(f.href) + '" style="--bf-delay:' + (0.32 + index * 0.08).toFixed(2) + 's;background:' + f.tint + '" aria-label="' + esc(f.title + ' — ' + f.desc) + '">' +
      '<span class="bf-sheen" aria-hidden="true"></span>' +
      '<span class="bf-art-wrap">' + art + '</span>' +
      '<span class="bf-card-body">' +
        '<span class="bf-card-title">' + esc(f.title) + '</span>' +
        '<span class="bf-card-desc">' + esc(f.desc) + '</span>' +
      '</span></a>';
  }

  function build() {
    var root = document.createElement('div');
    root.className = 'more-redesign-root';
    root.innerHTML =
      '<section id="more-features" class="bf-root" data-inview="false">' +
        '<div class="bf-glow bf-glow-top" aria-hidden="true"></div>' +
        '<div class="bf-glow bf-glow-bottom" aria-hidden="true"></div>' +
        '<div class="bf-wrap">' +
          '<div class="bf-head">' +
            '<div class="bf-enter" style="--bf-delay:0s"><span class="bf-eyebrow">' + INBOX_SVG + 'More features</span></div>' +
            '<h2 class="bf-enter" style="--bf-delay:.08s">Everything else<br>in the <span class="ghost" aria-hidden="true"><span></span></span> same tab</h2>' +
            '<div class="bf-enter" style="--bf-delay:.16s"><a class="see-more" href="/features">All features' + ARROW_SVG + '</a></div>' +
          '</div>' +
          '<div class="bf-panel bf-enter" style="--bf-delay:.24s"><div class="bf-grid">' +
            cardHtml('connect', connectArt(), false, 0) +
            cardHtml('performance', gaugeArt(), false, 1) +
            cardHtml('action', actionArt(), false, 2) +
            cardHtml('assets', assetsArt(), true, 3) +
            cardHtml('flow', flowArt(), true, 4) +
          '</div></div>' +
        '</div>' +
      '</section>';
    return root;
  }

  function init(root) {
    var sec = root.querySelector('#more-features');
    var ghostHolder = root.querySelector('.ghost > span');
    var needle = root.querySelector('.bf-needle');
    var badge = root.querySelector('.bf-gauge-badge');
    var segs = Array.prototype.slice.call(root.querySelectorAll('.bf-seg'));
    var SEQ = [0.74, 0.52, 0.88, 0.63];
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var gaugeFirst = null;
    var gaugeTimer = null;
    var gaugeIdx = 0;
    var gaugeShown = 0.12;
    var gaugeRaf = 0;

    function tweenBadge(target) {
      cancelAnimationFrame(gaugeRaf);
      var from = gaugeShown;
      var start = performance.now();
      function step(now) {
        var t = Math.min((now - start) / 1000, 1);
        var eased = 1 - Math.pow(1 - t, 3);
        gaugeShown = from + (target - from) * eased;
        badge.textContent = '+' + (gaugeShown * 18).toFixed(1) + '%';
        if (t < 1) gaugeRaf = requestAnimationFrame(step);
      }
      gaugeRaf = requestAnimationFrame(step);
    }

    function setGauge(value) {
      needle.style.transform = 'rotate(' + (-90 + value * 180).toFixed(2) + 'deg)';
      for (var i = 0; i < segs.length; i++) {
        segs[i].style.opacity = value * segs.length > i + 0.15 ? '1' : '0.26';
      }
      tweenBadge(value);
    }

    function startGauge() {
      if (gaugeFirst || gaugeTimer || gaugeRaf) return;
      gaugeFirst = setTimeout(function () {
        gaugeFirst = null;
        setGauge(SEQ[0]);
        if (still) return;
        gaugeIdx = 0;
        gaugeTimer = setInterval(function () {
          gaugeIdx = (gaugeIdx + 1) % SEQ.length;
          setGauge(SEQ[gaugeIdx]);
        }, 2700);
      }, 350);
    }

    function stopGauge() {
      if (gaugeFirst) { clearTimeout(gaugeFirst); gaugeFirst = null; }
      if (gaugeTimer) { clearInterval(gaugeTimer); gaugeTimer = null; }
      if (gaugeRaf) { cancelAnimationFrame(gaugeRaf); gaugeRaf = 0; }
    }

    function loadLottie() {
      function run() {
        if (!window.lottie || !ghostHolder) return;
        window.lottie.loadAnimation({
          container: ghostHolder,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          path: ASSET + 'wink.json'
        });
      }
      if (window.lottie) { run(); return; }
      var s = document.createElement('script');
      s.src = ASSET + 'lottie.min.js';
      s.onload = run;
      document.head.appendChild(s);
    }
    loadLottie();

    var seen = false;
    function reveal() {
      if (seen) return;
      seen = true;
      sec.classList.add('bf-seen');
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          sec.setAttribute('data-inview', entry.isIntersecting ? 'true' : 'false');
          if (entry.isIntersecting) {
            reveal();
            startGauge();
          } else {
            stopGauge();
          }
        });
      }, { threshold: 0.12 });
      io.observe(sec);
    } else {
      sec.setAttribute('data-inview', 'true');
      reveal();
    }
  }

  function tryMount() {
    var existing = document.querySelector('.more-redesign-root');
    var more = document.getElementById('more');
    if (!existing) {
      if (!more || !more.parentNode) return;
      var root = build();
      more.parentNode.insertBefore(root, more);
      existing = root;
      init(root);
    }
    var legacy = document.getElementById('more');
    if (legacy) legacy.setAttribute('data-arc-replaced', '');
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      tryMount();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
  else schedule();
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('load', schedule);
})();
