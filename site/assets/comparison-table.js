/* Comparison table added above the #pricing section on the home page. */
(function () {
  var ROWS = [
    ['Find the moments', 'Scrub hours of stream', 'Ranked for you, best first'],
    ['Cut the clip', 'Nudge the start and end', 'Setup to payoff, in whole sentences'],
    ['Frame it for phones', 'Crop and stack by hand', 'Facecam found, layouts per game'],
    ['Caption it', 'Type and time every word', 'Every word timed for you'],
    ['Write a hook', 'Stare at a blank line', 'One written for each clip'],
    ['Post it', 'Upload to each app', 'TikTok, Shorts and Reels in one post']
  ];
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  function esc(value) {
    return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function build() {
    var section = document.createElement('section');
    section.id = 'comparison';
    section.className = 'cmp-section';
    section.setAttribute('aria-labelledby', 'cmp-title');

    var rows = ROWS.map(function (row) {
      return '<div class="cmp-row">' +
        '<div class="cmp-job">' + esc(row[0]) + '</div>' +
        '<div class="cmp-by">' + esc(row[1]) + '</div>' +
        '<div class="cmp-here">' + CHECK + '<span>' + esc(row[2]) + '</span></div>' +
        '</div>';
    }).join('');

    section.innerHTML =
      '<div class="cmp-inner">' +
        '<h2 id="cmp-title" class="cmp-title">Clip streams without the editing' +
          '<span class="cmp-sub">every job between a stream and a post</span>' +
        '</h2>' +
        '<div class="cmp-card">' +
          '<div class="cmp-head">' +
            '<span class="cmp-head-job"></span>' +
            '<span>By hand</span>' +
            '<span>In Clip Studio</span>' +
          '</div>' +
          rows +
        '</div>' +
      '</div>';

    return section;
  }

  function tryMount() {
    if (document.getElementById('comparison')) return;
    var pricing = document.getElementById('pricing');
    if (!pricing || !pricing.parentNode) return;
    pricing.parentNode.insertBefore(build(), pricing);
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
