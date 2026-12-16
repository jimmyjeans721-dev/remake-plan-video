/* Security and self-custody section (21st.dev capture) as a self-contained
   vanilla implementation. Mounts in place of the legacy More features section. */
(function () {
  var ASSET = '/assets/security/';
  var CARDS = [
    { text: 'Self-custodial means you control your funds. We never have access.', video: ASSET + 'card0.webm', color: '#fffdf8' },
    { text: 'Our global Support team is here for you 24/7.', video: ASSET + 'card1.webm', color: '#ffffc4' },
    { text: 'Scam detection flags malicious transactions instantly.', video: ASSET + 'card2.webm', color: '#ffdadc' },
    { text: 'Connect your Ledger to keep your crypto even safer.', video: ASSET + 'card3.webm', color: '#e9e8ea' }
  ];
  var ARROW_LEFT = 'M15 5L8 12L15 19';
  var ARROW_RIGHT = 'M9 5L16 12L9 19';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  function build() {
    var root = document.createElement('div');
    root.className = 'security-and-self-custody-root';
    var cardsHtml = CARDS.map(function (c, i) {
      return '<li aria-label="Slide ' + (i + 1) + ' of 4" style="z-index:' + (4 - i) + '">' +
        '<a class="card" href="https://phantom.com/security" style="background-color:' + c.color + '" draggable="false" aria-label="' + esc(c.text) + '">' +
        '<video src="' + c.video + '" muted playsinline loop preload="auto"></video>' +
        '<p>' + c.text + '</p></a></li>';
    }).join('');
    var arrow = function (d) {
      return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="' + d + '" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
    };
    root.innerHTML =
      '<main><section id="security" style="--card-width:0px;--gap:0px">' +
        '<div class="heading-area"><div class="heading">' +
          '<h2>Controlled by you,<br>secured <span class="ghost" aria-hidden="true"><span></span></span> by us</h2>' +
          '<a class="see-more" href="https://phantom.com/security">See more <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M18 15V6M18 6H9M18 6L6.25 17.75" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>' +
        '</div></div>' +
        '<div class="carousel">' +
          '<div class="toolbar">' +
            '<div class="label"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="16" rx="4" stroke="currentColor" stroke-width="2"></rect><path d="M3 9H21M3 12H8L10 15H14L16 12H21" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></path></svg><h3>Your security</h3></div>' +
            '<div class="controls">' +
              '<button type="button" aria-label="Previous slide" disabled>' + arrow(ARROW_LEFT) + '</button>' +
              '<button type="button" aria-label="Next slide">' + arrow(ARROW_RIGHT) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="rail" tabindex="0" aria-label="Security features"><ul>' + cardsHtml + '</ul></div>' +
        '</div>' +
      '</section></main>';
    return root;
  }

  function init(root) {
    var sec = root.querySelector('#security');
    var rail = root.querySelector('.rail');
    var ul = root.querySelector('.rail ul');
    var lis = Array.prototype.slice.call(root.querySelectorAll('.rail li'));
    var prev = root.querySelectorAll('.controls button')[0];
    var next = root.querySelectorAll('.controls button')[1];
    var ghostHolder = root.querySelector('.ghost > span');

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
      cw = w >= 1024 ? Math.floor((w - 160) / 3 * 16) / 16 : w >= 768 ? (w - 128) / 2 : w - 64;
      gap = w >= 768 ? 32 : 16;
      max = w >= 1024 ? 1 : w >= 768 ? 2 : 3;
      sec.style.setProperty('--card-width', cw + 'px');
      sec.style.setProperty('--gap', gap + 'px');
      for (var i = 0; i < lis.length; i++) {
        lis[i].style.setProperty('--stack-x', ((w - (cw + 3 * 24)) / 2 - 48 + i * 24 - i * (cw + gap)) + 'px');
      }
      if (slide > max) slide = max;
      render();
    }

    function change(n) {
      sec.classList.add('spread');
      slide = Math.max(0, Math.min(max, n));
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

    Array.prototype.forEach.call(root.querySelectorAll('.card'), function (card) {
      var video = card.querySelector('video');
      function play() {
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      }
      function pause() { video.pause(); }
      card.addEventListener('mouseenter', play);
      card.addEventListener('mouseleave', pause);
      card.addEventListener('focus', play);
      card.addEventListener('blur', pause);
      video.addEventListener('loadeddata', function () {
        try { video.currentTime = 0.01; } catch (err) {}
      });
    });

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
    var existing = document.querySelector('.security-and-self-custody-root');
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
