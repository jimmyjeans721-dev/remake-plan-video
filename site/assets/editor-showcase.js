/* "The slow parts, in a click" editor showcase, mounted above the bento features section. */
(function () {
  var ARROW = '<svg class="es-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

  var FILM_FILTER = '<svg class="es-grade-defs" width="0" height="0" aria-hidden="true" focusable="false">' +
    '<filter id="es-film-grade" color-interpolation-filters="sRGB">' +
      '<feColorMatrix type="matrix" values="0.9055 0.0858 0.0087 0 0 0.0255 0.9658 0.0087 0 0 0.0255 0.0858 0.8887 0 0 0 0 0 1 0"></feColorMatrix>' +
      '<feComponentTransfer>' +
        '<feFuncR type="table" tableValues="0.0194 0.041 0.06 0.0779 0.0952 0.112 0.1283 0.1443 0.16 0.1755 0.1907 0.2058 0.2207 0.2354 0.25 0.2646 0.2791 0.2935 0.3078 0.3222 0.3365 0.3509 0.3652 0.3796 0.394 0.4085 0.4231 0.4377 0.4524 0.4673 0.4822 0.4973 0.5125 0.5276 0.5428 0.5579 0.573 0.588 0.6031 0.6182 0.6333 0.6484 0.6635 0.6786 0.6938 0.709 0.7242 0.7396 0.755 0.7704 0.786 0.8017 0.8175 0.8334 0.8495 0.8658 0.8822 0.899 0.9159 0.9333 0.951 0.9694 0.9886 1"></feFuncR>' +
        '<feFuncG type="table" tableValues="0.0368 0.0576 0.0759 0.0932 0.1099 0.126 0.1418 0.1572 0.1723 0.1872 0.2019 0.2164 0.2308 0.245 0.2591 0.2731 0.287 0.3009 0.3148 0.3286 0.3424 0.3562 0.3701 0.3839 0.3978 0.4118 0.4258 0.4399 0.4541 0.4684 0.4828 0.4973 0.512 0.5266 0.5412 0.5557 0.5703 0.5848 0.5994 0.6139 0.6284 0.643 0.6575 0.6721 0.6867 0.7014 0.7161 0.7309 0.7457 0.7606 0.7756 0.7907 0.8059 0.8213 0.8368 0.8525 0.8684 0.8845 0.9008 0.9175 0.9347 0.9523 0.9709 0.9918"></feFuncG>' +
        '<feFuncB type="table" tableValues="0.0446 0.0644 0.0819 0.0984 0.1143 0.1297 0.1447 0.1594 0.1739 0.1881 0.2021 0.2159 0.2296 0.2432 0.2566 0.27 0.2833 0.2965 0.3097 0.3229 0.3361 0.3493 0.3625 0.3757 0.389 0.4023 0.4157 0.4291 0.4427 0.4563 0.47 0.4839 0.4978 0.5118 0.5257 0.5396 0.5535 0.5673 0.5812 0.595 0.6089 0.6228 0.6367 0.6506 0.6645 0.6785 0.6925 0.7066 0.7208 0.735 0.7493 0.7637 0.7783 0.7929 0.8077 0.8226 0.8378 0.8531 0.8688 0.8847 0.901 0.9179 0.9356 0.9555"></feFuncB>' +
      '</feComponentTransfer>' +
    '</filter>' +
  '</svg>';

  var LIST_ITEMS = {
    captions: ['Spotlight', 'Guinea', 'Pop'],
    stream: ['Split', 'Small facecam', 'Circle facecam']
  };

  function head(title, desc, href) {
    var heading = href
      ? '<a href="' + href + '">' + title + ' ' + ARROW + '</a>'
      : title;
    return '<div class="es-head">' +
      '<h3 class="es-card-title">' + heading + '</h3>' +
      '<p class="es-desc">' + desc + '</p>' +
    '</div>';
  }

  function list(items, activeIndex) {
    return '<div class="es-list">' + items.map(function (item, i) {
      return '<span' + (i === activeIndex ? ' class="is-active"' : '') + '>' + item + '</span>';
    }).join('') + '</div>';
  }

  function art(inner) {
    return '<div class="es-art" aria-hidden="true">' + inner + '</div>';
  }

  function captionsCard() {
    return '<article class="es-card">' +
      head('Captions', 'Written from your audio, timed to every word, in the style you pick.', '#editor') +
      art(
        '<div class="es-preview es-preview--split">' +
          '<div class="es-vertical">' +
            '<video class="es-video" src="/site/creator.webm" poster="/site/creator.webp" muted loop playsinline preload="metadata" aria-hidden="true" tabindex="-1"></video>' +
            '<div class="es-caption"><span class="es-cap-1">Tells you</span><span class="es-cap-2">About</span></div>' +
          '</div>' +
          list(LIST_ITEMS.captions, 1) +
        '</div>'
      ) +
    '</article>';
  }

  function transcriptCard() {
    var tokens = [
      { text: 'So', weight: 2 },
      { text: 'um,', weight: 2, cut: true },
      { text: 'here\'s', weight: 3 },
      { text: 'the', weight: 2 },
      { text: 'thing.', weight: 3 },
      { text: '\u2026', weight: 5, cut: true },
      { text: 'Uh,', weight: 2, cut: true },
      { text: 'post', weight: 3 },
      { text: 'every', weight: 3 },
      { text: 'day.', weight: 3 }
    ];
    var words = tokens.map(function (token) {
      return '<span' + (token.cut ? ' class="es-cut"' : '') + '>' + token.text + '</span>';
    }).join('');
    var segments = tokens.map(function (token) {
      return '<i' + (token.cut ? ' class="cut"' : '') + ' style="flex:' + token.weight + ' 1 0%"></i>';
    }).join('');
    return '<article class="es-card">' +
      head('Edit by transcript', 'Take out filler words and pauses in a click, and the video follows.', '#editor') +
      art(
        '<div class="es-preview es-preview--pad">' +
          '<p class="es-transcript">' + words + '</p>' +
          '<div class="es-segments">' + segments + '</div>' +
          '<div class="es-buttons">' +
            '<span class="es-btn">Remove filler words</span>' +
            '<span class="es-btn">Remove pauses</span>' +
          '</div>' +
        '</div>'
      ) +
    '</article>';
  }

  function zoomBars() {
    var bars = '';
    for (var i = 0; i < 64; i++) {
      var peak = 0.18 + 0.82 * Math.abs(Math.sin(i * 0.9)) * Math.abs(Math.sin(i * 0.23 + 1));
      bars += '<i style="height:' + (peak * 100).toFixed(1) + '%"></i>';
    }
    return bars;
  }

  function autoZoomCard() {
    return '<article class="es-card">' +
      head('Auto zoom', 'Punch in wherever your voice lands, across the whole clip.') +
      art(
        '<div class="es-preview es-preview--pad">' +
          '<div class="es-vertical es-vertical--zoom">' +
            '<img src="/site/creator.webp" alt="" loading="lazy" draggable="false">' +
          '</div>' +
          '<div class="es-wave">' +
            '<div class="es-bars">' + zoomBars() + '</div>' +
            '<span class="es-diamond" style="left:12%"></span>' +
            '<span class="es-diamond" style="left:42%"></span>' +
            '<span class="es-diamond" style="left:70%"></span>' +
            '<span class="es-playhead" style="left:16.05%"></span>' +
          '</div>' +
        '</div>'
      ) +
    '</article>';
  }

  function gradingCard() {
    return '<article class="es-card">' +
      head('Colour grading', 'Give a clip or a whole scene a look, then fine-tune it with sliders and wheels.', '#editor') +
      art(
        '<div class="es-preview es-preview--pad">' +
          '<div class="es-grade">' + FILM_FILTER + '<img src="/site/sunset.webp" alt="" loading="lazy" draggable="false"></div>' +
          '<div class="es-options">' +
            '<span>Golden</span>' +
            '<span>Teal &amp; orange</span>' +
            '<span class="is-active">Film</span>' +
            '<span>Black &amp; white</span>' +
          '</div>' +
        '</div>'
      ) +
    '</article>';
  }

  function removeBgCard() {
    return '<article class="es-card">' +
      head('Remove background', 'Cut a person out of a picture, worked out on your own device.', '#editor') +
      art(
        '<div class="es-preview es-preview--pad">' +
          '<div class="es-bg">' +
            '<img src="/site/photographer.webp" alt="" loading="lazy" draggable="false" style="clip-path:inset(0 0 0 97.733%)">' +
            '<img src="/site/photographer-cutout.webp" alt="" loading="lazy" draggable="false" style="clip-path:inset(0 2.267% 0 0)">' +
            '<span class="es-bg-divider"></span>' +
          '</div>' +
          '<p class="es-note">Worked out on this device</p>' +
        '</div>'
      ) +
    '</article>';
  }

  function streamCard() {
    return '<article class="es-card">' +
      head('Stream layouts', 'Turn a stream into a vertical clip, with the facecam and the game where you want them.') +
      art(
        '<div class="es-preview es-preview--split">' +
          '<div class="es-vertical es-vertical--stream">' +
            '<span class="es-stream-game"></span>' +
            '<span class="es-stream-face"></span>' +
          '</div>' +
          list(LIST_ITEMS.stream, 1) +
        '</div>'
      ) +
    '</article>';
  }

  function build() {
    var section = document.createElement('section');
    section.id = 'editor-showcase';
    section.className = 'es-section';
    section.setAttribute('aria-labelledby', 'es-title');
    section.innerHTML =
      '<div class="es-inner">' +
        '<h2 id="es-title" class="es-title">The slow parts, in a click<span class="es-sub">all built into the editor</span></h2>' +
        '<div class="es-grid">' +
          captionsCard() +
          transcriptCard() +
          autoZoomCard() +
          gradingCard() +
          removeBgCard() +
          streamCard() +
        '</div>' +
      '</div>';
    return section;
  }

  function init(section) {
    var video = section.querySelector('.es-video');
    if (!video) return;
    var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    video.muted = true;
    video.playsInline = true;
    if (reduced) {
      try { video.pause(); } catch (e) {}
      return;
    }
    function play() {
      var result = video.play();
      if (result && typeof result.catch === 'function') result.catch(function () {});
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        var entry = entries[entries.length - 1];
        if (entry.isIntersecting) play();
        else video.pause();
      }, { threshold: 0.2 });
      io.observe(video);
    } else {
      play();
    }
  }

  function tryMount() {
    if (document.getElementById('editor-showcase')) return;
    var bento = document.querySelector('.more-redesign-root');
    if (!bento || !bento.parentNode) return;
    var section = build();
    var demo = document.getElementById('demo');
    if (demo && demo.parentNode === bento.parentNode) {
      demo.parentNode.insertBefore(section, demo.nextSibling);
    } else {
      bento.parentNode.insertBefore(section, bento);
    }
    init(section);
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
