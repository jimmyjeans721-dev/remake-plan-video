/* Replace the marketing nav's Integrations/Resources menus with in-page links:
   Product -> Clip it section, Features -> features bento, FAQ -> FAQ section. */
(function () {
  var DESKTOP_CLASS = 'text-[15px] leading-5 tracking-[-0.2px] transition-colors duration-200 cursor-pointer text-(--glass-ink)';
  var MOBILE_CLASS = 'flex h-14 w-full cursor-pointer items-center border-b border-(--glass-rule) text-[17px] font-medium tracking-[-0.2px] text-(--glass-ink)';
  var TARGETS = { Product: 'jobs', Features: 'more-features', FAQ: 'faq', Pricing: 'pricing' };
  var LABELS = ['Product', 'Features', 'FAQ'];
  var DOWNLOAD_URL = 'https://github.com/plan-video/plan-video/releases';
  var DOWNLOAD_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>';

  function scrollToElement(el) {
    var top = el.getBoundingClientRect().top + window.pageYOffset - 96;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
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

  function closeMobileMenu() {
    var toggle = document.querySelector('button[aria-controls="glass-nav-menu"]');
    if (toggle && toggle.getAttribute('aria-expanded') === 'true') toggle.click();
  }

  function makeButton(label, className, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = className;
    b.textContent = label;
    b.setAttribute('data-remake-nav-item', '');
    b.addEventListener('click', onClick);
    return b;
  }

  function makePricing(className) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = className;
    b.textContent = 'Pricing';
    b.setAttribute('data-remake-nav-item', '');
    b.addEventListener('click', function () { scrollToSection('pricing'); closeMobileMenu(); });
    return b;
  }

  function makeDownload() {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'nav-download';
    b.setAttribute('aria-label', 'Download plan.video');
    b.setAttribute('data-remake-nav-item', '');
    b.addEventListener('click', function () { scrollToSection('pricing'); closeMobileMenu(); });
    b.innerHTML = DOWNLOAD_SVG + '<span>Download</span>';
    return b;
  }

  function ensureDownload() {
    var nav = document.querySelector('header.site-glass > nav');
    if (!nav) return;
    var uls = nav.querySelectorAll(':scope > ul');
    var right = uls[uls.length - 1];
    if (!right || right.querySelector('a.nav-download')) return;
    var li = document.createElement('li');
    li.className = 'nav-download-li';
    li.appendChild(makeDownload());
    right.insertBefore(li, right.firstChild);
  }

  function buildDesktop(ul) {
    ul.innerHTML = '';
    LABELS.forEach(function (label) {
      var li = document.createElement('li');
      li.appendChild(makeButton(label, DESKTOP_CLASS, function () { scrollToSection(TARGETS[label]); }));
      ul.appendChild(li);
    });
    var li = document.createElement('li');
    li.appendChild(makePricing(DESKTOP_CLASS));
    ul.appendChild(li);
  }

  function buildMobile(menu) {
    menu.innerHTML = '';
    LABELS.forEach(function (label) {
      menu.appendChild(makeButton(label, MOBILE_CLASS + ' justify-between', function () {
        scrollToSection(TARGETS[label]);
        closeMobileMenu();
      }));
    });
    menu.appendChild(makePricing(MOBILE_CLASS));
  }

  function isBuilt(container, count) {
    var items = container.querySelectorAll('[data-remake-nav-item]');
    return items.length === count;
  }

  function ensureDesktop() {
    var ul = document.querySelector('header.site-glass nav > ul.hidden');
    if (!ul) return;
    ['glass-nav-product', 'glass-nav-integrations', 'glass-nav-resources'].forEach(function (id) {
      var panel = document.getElementById(id);
      if (panel) panel.remove();
    });
    if (!isBuilt(ul, 4)) buildDesktop(ul);
  }

  function ensureMobile() {
    var menu = document.getElementById('glass-nav-menu');
    if (!menu) return;
    if (!isBuilt(menu, 4)) buildMobile(menu);
  }

  function ensure() {
    ensureDesktop();
    ensureDownload();
    ensureMobile();
  }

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
