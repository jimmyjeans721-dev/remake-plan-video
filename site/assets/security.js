/* More features section, redesigned with the captured 21st.dev "Security and
   self-custody" layout, typography, colors and motion. Keeps the original
   More features content (eyebrow, heading, 8 feature cards, All features link)
   and mounts in place of the legacy React section. */
(function () {
  var ASSET = '/assets/security/';
  var IMG = '/assets/';
  var CARDS = [
    { title: 'Bulk scheduling', text: 'Schedule a batch of videos at once, captioned from one template.', img: IMG + 'bulk-scheduling-Bi0I-No6.webp', href: '/features/bulk-scheduling', color: '#fffdf8' },
    { title: 'Auto-schedule', text: 'Set your posting times once, and each post takes the next free one.', img: IMG + 'posting-queue-CryAcYnV.webp', href: '/features/posting-queue', color: '#ffffc4' },
    { title: 'Collaboration', text: 'Your team in each workspace, and client feedback by link.', img: IMG + 'collaboration-BwC6D4X0.webp', href: '/features/collaboration', color: '#ffdadc' },
    { title: 'Templates', text: 'Reuse post templates, saved captions and hashtag sets.', img: IMG + 'templates-Bl1oJS67.webp', href: '/features/templates', color: '#e9e8ea' },
    { title: 'Cross-posting', text: 'One post to every network, each previewed and checked.', img: IMG + 'cross-posting-CLoWItJT.webp', href: '/features/cross-posting', color: '#fffdf8' },
    { title: 'Plugs', text: 'Repost or reply under a post once it takes off.', img: IMG + 'plugs-l15mwMs5.webp', href: '/features/plugs', color: '#ffffc4' },
    { title: 'Caption styles', text: 'Eight caption styles, edited word by word.', img: IMG + 'caption-styles-Bz-gfw1m.webp', href: '/features/caption-styles', color: '#ffdadc' },
    { title: 'Competitor tracking', soon: true, text: 'See what works for accounts like yours.', img: IMG + 'competitor-tracking-DSc8kb78.webp', href: '/features/competitor-tracking', color: '#e9e8ea' }
  ];
  var ARROW_LEFT = 'M15 5L8 12L15 19';
  var ARROW_RIGHT = 'M9 5L16 12L9 19';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  function build() {
    var root = document.createElement('div');
    root.className = 'more-redesign-root';
    var n = CARDS.length;
    var cardsHtml = CARDS.map(function (c, i) {
      return '<li aria-label="Slide ' + (i + 1) + ' of ' + n + '" style="z-index:' + (n - i) + '">' +
        '<a class="card" href="' + esc(c.href) + '" style="background-color:' + c.color + '" draggable="false" aria-label="' + esc(c.title + ' — ' + c.text) + '">' +
        '<img src="' + esc(c.img) + '" alt="" loading="lazy" decoding="async" draggable="false">' +
        '<span class="card-text">' +
          '<span class="card-title">' + esc(c.title) + (c.soon ? '<span class="soon">Soon</span>' : '') + '</span>' +
          '<span class="card-desc">' + esc(c.text) + '</span>' +
        '</span></a></li>';
    }).join('');
    var arrow = function (d) {
      return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="' + d + '" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
    };
    root.innerHTML =
      '<main><section id="more-features" style="--card-width:0px;--gap:0px">' +
        '<div class="heading-area"><div class="heading">' +
          '<h2>Everything else<br>in the <span class="ghost" aria-hidden="true"><span></span></span> same tab</h2>' +
          '<a class="see-more" href="/features">All features <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M18 15V6M18 6H9M18 6L6.25 17.75" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' +
        '</div></div>' +
        '<div class="carousel">' +
          '<div class="toolbar">' +
            '<div class="label"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="16" rx="4" stroke="currentColor" stroke-width="2"></rect><path d="M3 9H21M3 12H8L10 15H14L16 12H21" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></path></svg><h3>More features</h3></div>' +
            '<div class="controls">' +
              '<button type="button" aria-label="Previous slide" disabled>' + arrow(ARROW_LEFT) + '</button>' +
              '<button type="button" aria-label="Next slide">' + arrow(ARROW_RIGHT) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="rail" tabindex="0" aria-label="More features"><ul>' + cardsHtml + '</ul></div>' +
        '</div>' +
      '</section></main>';
    return root;
  }

  function init(root) {
    var sec = root.querySelector('#more-features');
    var rail = root.querySelector('.rail');
    var ul = root.querySelector('.rail ul');
    var lis = Array.prototype.slice.call(root.querySelectorAll('.rail li'));
    var prev = root.querySelectorAll('.controls button')[0];
    var next = root.querySelectorAll('.controls button')[1];
    var ghostHolder = root.querySelector('.ghost > span');
    var n = CARDS.length;

    var slide = 0;
    var max = 0;
    var cw = 0;
    var gap = 0;
    var dragStart = null;
    var dragOffset = 0;
    var preventClick = false;

    function render() {
      ul.style.transform = 'translateX(' + (-slide * (cw + gap) + dragOffset) + 'px)';
      ul.style.transition = dragOffset ? 'none' : '';
      prev.disabled = slide === 0;
      next.disabled = slide === max;
    }

    function compute() {
      var w = window.innerWidth;
      var visible = w >= 1024 ? 3 : w >= 768 ? 2 : 1;
      cw = w >= 1024 ? Math.floor((w - 160) / 3 * 16) / 16 : w >= 768 ? (w - 128) / 2 : w - 64;
      gap = w >= 768 ? 32 : 16;
      max = Math.max(0, n - visible);
      sec.style.setProperty('--card-width', cw + 'px');
      sec.style.setProperty('--gap', gap + 'px');
      for (var i = 0; i < lis.length; i++) {
        lis[i].style.setProperty('--stack-x', ((w - (cw + (n - 1) * 24)) / 2 - 48 + i * 24 - i * (cw + gap)) + 'px');
      }
      if (slide > max) slide = max;
      render();
    }

    function change(v) {
      sec.classList.add('spread');
      slide = Math.max(0, Math.min(max, v));
      render();
    }

    function update() {
      if (rail.getBoundingClientRect().top < window.innerHeight * 0.83) {
        sec.classList.add('spread');
      }
    }

    prev.addEventListener('click', function () { change(slide - 1); });
    next.addEventListener('click', function () { change(slide + 1); });

    rail.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') change(slide + 1);
      if (e.key === 'ArrowLeft') change(slide - 1);
    });

    rail.addEventListener('pointerdown', function (e) {
      dragStart = e.clientX;
      preventClick = false;
    });

    rail.addEventListener('pointermove', function (e) {
      if (dragStart === null) return;
      var dx = e.clientX - dragStart;
      if (Math.abs(dx) > 12) {
        preventClick = true;
        if (rail.setPointerCapture) {
          try { rail.setPointerCapture(e.pointerId); } catch (err) {}
        }
        dragOffset = Math.max(-max * (cw + gap), Math.min(0, -slide * (cw + gap) + dx)) + slide * (cw + gap);
        render();
      }
    });

    rail.addEventListener('pointerup', function (e) {
      if (dragStart !== null && Math.abs(e.clientX - dragStart) > 50) {
        preventClick = true;
        change(slide + (e.clientX < dragStart ? 1 : -1));
      }
      dragStart = null;
      dragOffset = 0;
      render();
    });

    rail.addEventListener('pointercancel', function () {
      dragStart = null;
      dragOffset = 0;
      render();
    });

    rail.addEventListener('click', function (e) {
      if (preventClick) {
        e.preventDefault();
        preventClick = false;
      }
    }, true);

    function loadLottie() {
      function run() {
        if (!window.lottie) return;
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

    compute();
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', function () { compute(); update(); });
    setTimeout(function () { sec.classList.add('dark'); }, 150);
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
