/* Add the blue squirrel mascot under the FAQ heading on the left side. */
(function () {
  var SRC = '/site/faq-mascot.webp';
  var WRAP_CLASS = 'faq-mascot';

  function insert() {
    var faq = document.getElementById('faq');
    if (!faq || faq.querySelector('.' + WRAP_CLASS)) return;
    var headings = faq.querySelectorAll('h2');
    var heading = null;
    for (var i = 0; i < headings.length; i++) {
      if (headings[i].textContent.indexOf('Questions, answered') !== -1) {
        heading = headings[i];
        break;
      }
    }
    if (!heading || !heading.parentElement) return;

    var wrap = document.createElement('div');
    wrap.className = WRAP_CLASS;
    wrap.style.cssText = 'margin-top:32px;max-width:400px;';

    var img = document.createElement('img');
    img.src = SRC;
    img.alt = 'Blue squirrel working at a desk';
    img.width = 900;
    img.height = 960;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.style.cssText = 'display:block;width:100%;height:auto;';

    wrap.appendChild(img);
    heading.parentElement.appendChild(wrap);
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      insert();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
  else schedule();
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('load', schedule);
})();
