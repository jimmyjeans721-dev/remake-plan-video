(function () {
  var SCROLL_OFFSET = 96;
  var MENU = {
    Home: { href: '#top', action: 'home' },
    Features: { href: '#more-features', action: 'section', id: 'more-features' },
    FAQ: { href: '#faq', action: 'section', id: 'faq' },
    Pricing: { href: '/pricing' },
    Updates: { href: '/changelog' },
    Contact: { href: '/contact', action: 'contact' }
  };

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  function scrollToElement(el) {
    var top = el.getBoundingClientRect().top + window.pageYOffset - SCROLL_OFFSET;
    window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  function scrollToSection(id) {
    var el = document.getElementById(id);
    if (el) { scrollToElement(el); return; }
    var tries = 0;
    var timer = setInterval(function () {
      var found = document.getElementById(id);
      if (found) {
        clearInterval(timer);
        scrollToElement(found);
        return;
      }
      if (++tries > 120) { clearInterval(timer); return; }
      window.scrollBy(0, 700);
    }, 60);
  }

  function ensure() {
    var footer = document.querySelector('footer');
    if (!footer) return;
    var anchors = footer.querySelectorAll('a');
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      var label = (a.textContent || '').replace(/\s+/g, ' ').trim();
      var item = MENU[label];
      if (!item) continue;
      if (a.getAttribute('data-remake-footer-item')) continue;
      if (a.getAttribute('href') !== '#') continue;
      a.setAttribute('data-remake-footer-item', item.action || 'page');
      if (item.id) a.setAttribute('data-remake-footer-section', item.id);
      a.setAttribute('href', item.href);
    }
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[data-remake-footer-item]');
    if (!a) return;
    var action = a.getAttribute('data-remake-footer-item');
    if (action === 'home') {
      e.preventDefault();
      scrollToTop();
    } else if (action === 'section') {
      e.preventDefault();
      scrollToSection(a.getAttribute('data-remake-footer-section'));
    } else if (action === 'contact') {
      e.preventDefault();
      e.stopImmediatePropagation();
      window.location.assign('/contact');
    }
  }, true);

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      ensure();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
  else schedule();
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('load', schedule);
})();
