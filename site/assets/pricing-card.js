/* Pricing section: "One price. Lifetime access." card above the FAQ.
   Light card layout adapted from the supaste pricing screenshot; tiers, prices,
   features and notes follow the plan.video Windows lifetime-license prompt.
   Scoped to #pricing. Mounted lazily once the bento (#more) section exists. */
(function () {
  var TIERS = [
    { id: '1', label: '1 device', price: 39, originalPrice: 79, licenseText: '1 Windows device license' },
    { id: '2', label: '2 devices', price: 59, originalPrice: 119, licenseText: '2 Windows device licenses' },
    { id: '3', label: '3 devices', price: 79, originalPrice: 159, licenseText: '3 Windows device licenses' }
  ];
  var BASE_FEATURES = [
    'One-time payment — no subscriptions',
    'Unlimited local stream & video clipping',
    'Bring your own AI keys (zero markup)',
    'Schedule to 8 social networks',
    'Lifetime updates included',
    '14-day money-back guarantee'
  ];
  var DOWNLOAD_URL = 'https://github.com/plan-video/plan-video/releases';

  var WIN_ICON = '<svg class="pr-win" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2.6 4.9 10.4 3.8v7.5H2.6V4.9Zm0 7.6h7.8v7.5L2.6 18.9v-6.4Zm9-8.8L21.4 2v9.2H11.6V3.7Zm0 9.5h9.8V22l-9.8-1.4v-7.4Z"/></svg>';
  var MAC_ICON = '<svg class="pr-mac" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z"/></svg>';
  var APP_ICON = '<span class="pr-app-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="currentColor"><path d="M5.76,25.69c-1.62,-2.69 -2.42,-6.46 -2.42,-10.23c0,-8.08 1.88,-13.46 6.19,-13.46c2.56,0 4.8,1.72 5.46,4.19c0.66,2.47 -0.42,5.08 -2.64,6.36c-0.87,0.48 -1.97,0.18 -2.46,-0.68c-0.5,-0.86 -0.21,-1.96 0.64,-2.47c0.85,-0.49 1.22,-1.52 0.89,-2.44c-0.33,-0.92 -1.28,-1.47 -2.25,-1.3c-0.96,0.17 -1.67,1.01 -1.67,1.99c0,5.92 0.74,11.44 2.36,15.43c0.14,0.34 0.48,0.57 0.85,0.57c0.43,0 0.79,-0.29 0.89,-0.71c0.9,-3.86 4.65,-6.46 4.65,-10.72c0,-1.92 0.76,-3.36 1.89,-4.22c-0.38,-0.36 -0.67,-0.81 -0.83,-1.35c-0.24,-0.85 -0.09,-1.71 0.34,-2.4c0.05,-0.09 0.14,-0.15 0.24,-0.18c0.1,-0.03 0.21,-0.02 0.3,0.03c0.73,0.35 1.32,1.01 1.56,1.85c0.12,0.43 0.15,0.86 0.08,1.27c0.32,-0.07 0.65,-0.1 0.98,-0.1c1.88,0 3.23,1.08 4.31,2.69l1.35,1.88c0.54,0.81 0.54,1.88 -0.27,2.42c-0.35,0.24 -0.76,0.42 -1.19,0.58l-0.14,-0.08c-0.5,-0.29 -1.12,-0.3 -1.62,-0.01c-0.5,0.29 -0.81,0.82 -0.81,1.4v4.58c0,0.58 0.31,1.11 0.81,1.4c0.28,0.16 0.6,0.23 0.91,0.21c0.1,0.76 0.16,1.57 0.16,2.43c0,3.23 -2.69,5.38 -4.85,5.38h-7c-2.69,0 -5.11,-1.62 -6.73,-4.31zM22.18,11.61c0.4,0 0.73,-0.33 0.73,-0.73c0,-0.4 -0.33,-0.73 -0.73,-0.73c-0.4,0 -0.73,0.33 -0.73,0.73c0,0.4 0.33,0.73 0.73,0.73zM23.36,16v4.58c0,0.25 0.13,0.48 0.35,0.61c0.22,0.12 0.48,0.12 0.7,0l3.9,-2.29c0.22,-0.13 0.35,-0.36 0.35,-0.6c0,-0.25 -0.13,-0.48 -0.35,-0.6l-3.9,-2.29c-0.22,-0.13 -0.48,-0.13 -0.7,0c-0.22,0.12 -0.35,0.36 -0.35,0.61z"/></svg></span>';
  var CHECK_ICON = '<span class="pr-check" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2.5 6 5 8.5 9.5 3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function featureList(items) {
    return items.map(function (text, i) {
      var last = i === items.length - 1;
      return '<li>' + CHECK_ICON + '<span' + (last ? ' data-pr-license' : '') + '>' + text + '</span></li>';
    }).join('');
  }

  function build() {
    var section = document.createElement('section');
    section.id = 'pricing';
    section.className = 'pr-section';
    section.setAttribute('aria-labelledby', 'pr-title');

    var tabs = TIERS.map(function (tier, i) {
      return '<button type="button" class="pr-tier' + (i === 0 ? ' is-active' : '') + '"' +
        ' role="tab" id="pr-tab-' + tier.id + '" aria-controls="pr-panel"' +
        ' aria-selected="' + (i === 0 ? 'true' : 'false') + '"' +
        ' tabindex="' + (i === 0 ? '0' : '-1') + '"' +
        ' data-pr-tier="' + i + '">' + tier.label + '</button>';
    }).join('');

    section.innerHTML = [
      '<div class="pr-inner">',
      '<h2 id="pr-title" class="pr-title">One price.<br>Lifetime access.</h2>',
      '<p class="pr-sub">Get lifetime access to plan.video on your Windows PC.</p>',
      '<p class="pr-risk">Try it risk-free. If plan.video doesn\'t fit your workflow, email us within 14 days for a full refund.</p>',
      '<p class="pr-proof"><span class="pr-stars" aria-hidden="true">★★★★★</span><span class="pr-sr">Rated 5 out of 5 stars.</span><span class="pr-proof-text">Built for streamers &amp; short-form creators</span></p>',
      '<div class="pr-card-wrap">',
      '<div class="pr-card" id="pr-panel" role="tabpanel" aria-labelledby="pr-tab-1">',
      '<div class="pr-badge">' + APP_ICON + '<span>plan.video app for Windows</span></div>',
      '<div class="pr-tiers" role="tablist" aria-label="Select device license count">' + tabs + '</div>',
      '<div class="pr-price" aria-live="polite" aria-atomic="true">',
      '<span class="pr-price-now" data-pr-price>$39</span>',
      '<s class="pr-price-was" data-pr-was aria-label="Original price $79">$79</s>',
      '</div>',
      '<div class="pr-offer">',
      '<div class="pr-offer-row"><span>Limited launch offer for early users</span><span class="pr-offer-off">50% OFF</span></div>',
      '<div class="pr-bar" role="img" aria-label="34 of 50 early-bird licenses claimed"><span></span></div>',
      '<p class="pr-offer-note">34 of 50 early-bird licenses claimed before price increases</p>',
      '</div>',
      '<ul class="pr-list">' + featureList(BASE_FEATURES.concat([TIERS[0].licenseText])) + '</ul>',
      '<div class="pr-actions">',
      '<a class="pr-dl pr-dl-win" href="' + DOWNLOAD_URL + '" target="_blank" rel="noopener noreferrer">' + WIN_ICON + '<span>Download for Windows</span></a>',
      '<span class="pr-mac-wrap">',
      '<button type="button" class="pr-dl pr-dl-mac" disabled aria-disabled="true" aria-label="Download for macOS — coming soon">' + MAC_ICON + '<span>Download for macOS</span></button>',
      '<span class="pr-dl-badge" aria-hidden="true">Coming soon</span>',
      '</span>',
      '</div>',
      '</div>',
      '<p class="pr-note">+ VAT where applicable. Secure one-time checkout with instant license key delivery.</p>',
      '</div>',
      '</div>'
    ].join('');

    return section;
  }

  function pop(el) {
    if (!el || reducedMotion()) return;
    el.classList.remove('pr-pop');
    void el.offsetWidth;
    el.classList.add('pr-pop');
  }

  function selectTier(section, index, animate) {
    var tier = TIERS[index];
    if (!tier) return;
    if (section.getAttribute('data-pr-active') === String(index) && !animate) return;
    section.setAttribute('data-pr-active', String(index));

    var tabs = section.querySelectorAll('.pr-tier');
    for (var i = 0; i < tabs.length; i++) {
      var on = i === index;
      tabs[i].classList.toggle('is-active', on);
      tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
      tabs[i].tabIndex = on ? 0 : -1;
    }

    var price = section.querySelector('[data-pr-price]');
    var was = section.querySelector('[data-pr-was]');
    var license = section.querySelector('[data-pr-license]');
    var panel = section.querySelector('#pr-panel');

    if (price) price.textContent = '$' + tier.price;
    if (was) {
      was.textContent = '$' + tier.originalPrice;
      was.setAttribute('aria-label', 'Original price $' + tier.originalPrice);
    }
    if (license) license.textContent = tier.licenseText;
    if (panel) panel.setAttribute('aria-labelledby', 'pr-tab-' + tier.id);

    if (animate) {
      pop(price);
      pop(license);
    }
  }

  function init(section) {
    section.setAttribute('data-pr-active', '0');

    section.addEventListener('click', function (e) {
      var tab = e.target && e.target.closest ? e.target.closest('.pr-tier') : null;
      if (!tab || !section.contains(tab)) return;
      var index = parseInt(tab.getAttribute('data-pr-tier'), 10);
      if (index === parseInt(section.getAttribute('data-pr-active'), 10)) return;
      selectTier(section, index, true);
    });

    section.addEventListener('keydown', function (e) {
      var tab = e.target && e.target.closest ? e.target.closest('.pr-tier') : null;
      if (!tab || !section.contains(tab)) return;
      var tabs = Array.prototype.slice.call(section.querySelectorAll('.pr-tier'));
      var current = tabs.indexOf(tab);
      var next = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (current + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (current - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next < 0) return;
      e.preventDefault();
      selectTier(section, next, true);
      tabs[next].focus();
    });
  }

  function tryMount() {
    if (document.getElementById('pricing')) return;

    var bento = document.querySelector('.more-redesign-root');
    var faq = document.getElementById('faq');
    var section = build();

    if (bento && bento.parentNode) {
      bento.parentNode.insertBefore(section, bento.nextSibling);
    } else if (faq && faq.parentNode) {
      faq.parentNode.insertBefore(section, faq);
    } else {
      return;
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
