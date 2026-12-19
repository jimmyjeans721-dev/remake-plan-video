/* Condensed video editor showcase, mounted below the #tools bento feature grid. */
(function () {
  var PLAY_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>';
  var VOL_OFF_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"/><path d="m16.5 14.5 5-5"/><path d="m16.5 9.5 5 5"/></svg>';
  var VOL_ON_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg>';
  var CHECK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var ARROW_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

  function build() {
    var section = document.createElement('section');
    section.id = 'editor-showcase';
    section.className = 'es-section';
    section.setAttribute('aria-labelledby', 'es-title');

    section.innerHTML =
      '<div class="es-inner">' +
        '<h2 id="es-title" class="es-title">See the editor in motion' +
          '<span class="es-sub">timeline, captions, and layout in one place</span>' +
        '</h2>' +
        '<div class="es-card">' +
          '<div class="es-player">' +
            '<video class="es-video" src="/site/editor/creator.webm" ' +
              'muted loop playsinline preload="metadata" aria-label="Condensed video editor showcase"></video>' +
            '<button type="button" class="es-play" aria-label="Play">' + PLAY_ICON + '</button>' +
            '<button type="button" class="es-mute" aria-label="Turn sound on">' + VOL_OFF_ICON + '</button>' +
          '</div>' +
          '<div class="es-info">' +
            '<span class="es-pill">Built-in video editor</span>' +
            '<h3 class="es-card-title">From raw clip to ready to post, in one tab.</h3>' +
            '<p class="es-card-desc">Trim on the timeline or by transcript, style word-by-word captions, and frame your facecam without exporting to another app.</p>' +
            '<ul class="es-points">' +
              '<li class="es-point">' + CHECK_ICON + '<span>Multi-track timeline &amp; instant transcript cuts</span></li>' +
              '<li class="es-point">' + CHECK_ICON + '<span>Auto zoom, colour grading &amp; background removal</span></li>' +
              '<li class="es-point">' + CHECK_ICON + '<span>Vertical stream layouts built for Shorts, Reels &amp; TikTok</span></li>' +
            '</ul>' +
            '<a class="es-cta" href="/features/timeline-editor">Explore the editor' + ARROW_ICON + '</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    return section;
  }

  function init(section) {
    var video = section.querySelector('.es-video');
    var player = section.querySelector('.es-player');
    var playBtn = section.querySelector('.es-play');
    var muteBtn = section.querySelector('.es-mute');
    if (!video || !player || !playBtn || !muteBtn) return;

    var playing = false;
    var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    function render() {
      playBtn.hidden = playing;
    }

    function start() {
      var result = video.play();
      if (result && typeof result.catch === 'function') result.catch(function () {});
    }

    function toggle() {
      if (video.paused) start();
      else video.pause();
    }

    function updateMute() {
      var muted = video.muted;
      muteBtn.innerHTML = muted ? VOL_OFF_ICON : VOL_ON_ICON;
      muteBtn.setAttribute('aria-label', muted ? 'Turn sound on' : 'Turn sound off');
    }

    video.addEventListener('play', function () { playing = true; render(); });
    video.addEventListener('pause', function () { playing = false; render(); });
    video.addEventListener('click', toggle);

    playBtn.addEventListener('click', function (event) {
      event.stopPropagation();
      toggle();
    });

    muteBtn.addEventListener('click', function (event) {
      event.stopPropagation();
      video.muted = !video.muted;
      updateMute();
      if (!video.muted && video.paused) start();
    });

    video.muted = true;
    updateMute();
    render();

    if ('IntersectionObserver' in window && !reduced) {
      var io = new IntersectionObserver(function (entries) {
        var entry = entries[entries.length - 1];
        if (entry.isIntersecting) start();
        else video.pause();
      }, { rootMargin: '0px' });
      io.observe(player);
    }
  }

  function tryMount() {
    if (document.getElementById('editor-showcase')) return;
    var anchor = document.querySelector('.more-redesign-root') || document.getElementById('tools');
    if (!anchor || !anchor.parentNode) return;
    var section = build();
    anchor.parentNode.insertBefore(section, anchor.nextSibling);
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
