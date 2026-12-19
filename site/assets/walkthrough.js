/* "Watch it clip a Twitch stream" 44-second walkthrough, mounted above the bento features section. */
(function () {
  var STEPS = [
    'Paste a stream link or upload a video.',
    'plan.video finds the moments worth clipping.',
    'Tweak a clip if you like, then schedule it.'
  ];

  var CHAPTERS = [
    { at: 0, title: 'Add your channel' },
    { at: 2, title: 'Pick a past stream' },
    { at: 4, title: 'Ten clips, best first' },
    { at: 8, title: 'Pick a layout' },
    { at: 20, title: 'Captions' },
    { at: 24, title: 'A hook on top' },
    { at: 35, title: 'Download the MP4' }
  ];

  var PLAY_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>';
  var TRI_ICON = '<svg class="wt-tri" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>';
  var VOL_OFF_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"/><path d="m16.5 14.5 5-5"/><path d="m16.5 9.5 5 5"/></svg>';
  var VOL_ON_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg>';

  function esc(value) {
    return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function clock(seconds) {
    return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
  }

  function build() {
    var section = document.createElement('section');
    section.id = 'demo';
    section.className = 'wt-section';
    section.setAttribute('aria-labelledby', 'wt-title');

    var steps = STEPS.map(function (text, i) {
      return '<li class="wt-step">' +
        '<span class="wt-num" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="wt-step-text">' + esc(text) + '</span>' +
        '</li>';
    }).join('');

    var chapters = CHAPTERS.map(function (chapter) {
      return '<li>' +
        '<button type="button" class="wt-chapter" data-at="' + chapter.at + '">' +
          '<span class="wt-time">' + clock(chapter.at) + '</span>' +
          '<span class="wt-chap-title">' + esc(chapter.title) + '</span>' +
          TRI_ICON +
        '</button>' +
        '</li>';
    }).join('');

    section.innerHTML =
      '<div class="wt-inner">' +
        '<ol class="wt-steps">' + steps + '</ol>' +
        '<h2 id="wt-title" class="wt-title">Watch it clip a Twitch stream' +
          '<span class="wt-sub">in 44 seconds</span>' +
        '</h2>' +
        '<div class="wt-card">' +
          '<div class="wt-player">' +
            '<video class="wt-video" src="/site/clip-studio/demo.mp4" poster="/site/clip-studio/demo.webp" ' +
              'muted loop playsinline preload="none" aria-label="Clip Studio, from a stream to a clip"></video>' +
            '<button type="button" class="wt-play" aria-label="Play">' + PLAY_ICON + '</button>' +
            '<button type="button" class="wt-mute" aria-label="Turn sound on">' + VOL_OFF_ICON + '</button>' +
          '</div>' +
          '<div class="wt-info">' +
            '<p class="wt-body">One real Twitch stream, from a channel name to a finished clip.</p>' +
            '<ol class="wt-chapters">' + chapters + '</ol>' +
          '</div>' +
        '</div>' +
      '</div>';

    return section;
  }

  function init(section) {
    var video = section.querySelector('.wt-video');
    var player = section.querySelector('.wt-player');
    var playBtn = section.querySelector('.wt-play');
    var muteBtn = section.querySelector('.wt-mute');
    var chapterBtns = Array.prototype.slice.call(section.querySelectorAll('.wt-chapter'));
    if (!video || !playBtn || !muteBtn) return;

    var playing = false;
    var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    function activeIndex() {
      var time = video.currentTime || 0;
      var idx = -1;
      for (var i = 0; i < CHAPTERS.length; i++) {
        if (CHAPTERS[i].at <= time) idx = i;
      }
      return idx;
    }

    function render() {
      playBtn.hidden = playing;
      var idx = activeIndex();
      var on = idx >= 0 && (video.currentTime || 0) > 0;
      for (var i = 0; i < chapterBtns.length; i++) {
        var active = on && i === idx;
        chapterBtns[i].classList.toggle('is-active', active);
        if (active) chapterBtns[i].setAttribute('aria-current', 'true');
        else chapterBtns[i].removeAttribute('aria-current');
      }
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

    video.addEventListener('timeupdate', render);
    video.addEventListener('seeked', render);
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

    chapterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var at = parseFloat(btn.getAttribute('data-at')) || 0;
        video.currentTime = at;
        start();
      });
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
    if (document.getElementById('demo')) return;
    var bento = document.querySelector('.more-redesign-root');
    if (!bento || !bento.parentNode) return;
    var section = build();
    bento.parentNode.insertBefore(section, bento);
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
