/* Remake runtime. Loaded first on every remade page.
   1. Answers the site's own API calls (fetch and XHR) from the responses recorded during the visit,
      so pages that load their content from an API still work from your copy.
   2. Sends links to pages that weren't remade back to the original site.
   3. Holds back form submissions until you wire them to your own email or tool. */
(function () {
  var CFG = {"origin":"https://plan.video","pages":["/","/contact"],"net":{"POST https://gateway.umami.is/api/send #95f11634":{"file":"/_remake/net/9cb2b76c82ac.json","status":200,"type":"application/json"},"POST https://gateway.umami.is/api/send #dfd51546":{"file":"/_remake/net/32edef813fed.json","status":200,"type":"application/json"}}};
  window.__REMAKE__ = CFG;

  function fnv(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16);
  }
  function pad(h) {
    while (h.length < 8) h = "0" + h;
    return h;
  }
  function original(url) {
    try {
      var u = new URL(url, location.href);
      if (u.origin === location.origin) return CFG.origin + u.pathname + u.search;
      return u.href;
    } catch (e) {
      return url;
    }
  }
  function lookup(method, url, body) {
    var m = (method || "GET").toUpperCase();
    var candidates = [];
    var o = original(url);
    candidates.push(o);
    // Volatile params (e.g. a per-request nonce) differ between the recording and the replay: try the
    // URL without them, then the bare path.
    try {
      var u = new URL(url, location.href);
      if (u.search) {
        var params = new URLSearchParams(u.search);
        var volatileParam = false;
        ["discover", "ts", "_", "nonce", "t"].forEach(function (name) {
          if (params.has(name)) { params.delete(name); volatileParam = true; }
        });
        if (volatileParam) candidates.push(CFG.origin + u.pathname + (params.toString() ? "?" + params.toString() : ""));
      }
      candidates.push(CFG.origin + u.pathname);
    } catch (e) {}
    for (var i = 0; i < candidates.length; i++) {
      var key = m + " " + candidates[i];
      if (body && typeof body === "string") {
        var withBody = CFG.net[key + " #" + pad(fnv(body))];
        if (withBody) return withBody;
      }
      if (CFG.net[key]) return CFG.net[key];
    }
    return null;
  }

  if (window.fetch) {
    var realFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      try {
        var url = typeof input === "string" ? input : input && input.url;
        var method = (init && init.method) || (input && input.method) || "GET";
        var body = init && typeof init.body === "string" ? init.body : "";
        var hit = url && lookup(method, url, body);
        if (hit) {
          return realFetch(hit.file).then(function (res) {
            return res.blob().then(function (blob) {
              return new Response(blob, { status: hit.status || 200, headers: { "content-type": hit.type || blob.type } });
            });
          });
        }
      } catch (e) {}
      return realFetch(input, init);
    };
  }

  var XHR = window.XMLHttpRequest && window.XMLHttpRequest.prototype;
  if (XHR) {
    var open = XHR.open;
    var send = XHR.send;
    XHR.open = function (method, url) {
      this.__remake = { method: method, url: url, args: arguments };
      return open.apply(this, arguments);
    };
    XHR.send = function (body) {
      var r = this.__remake;
      var hit = r && lookup(r.method, r.url, typeof body === "string" ? body : "");
      if (hit) {
        var args = Array.prototype.slice.call(r.args);
        args[0] = "GET";
        args[1] = hit.file;
        open.apply(this, args);
        return send.call(this);
      }
      return send.apply(this, arguments);
    };
  }

  try {
    if (navigator.serviceWorker) navigator.serviceWorker.register = function () { return Promise.reject(new Error("Service workers are off in a remake.")); };
    navigator.sendBeacon = function () { return true; };
  } catch (e) {}

  // Images (and videos/posters) saved under hashed names: map a requested address to its recorded file.
  function mapUrl(v) {
    if (!v || typeof v !== "string" || v.charAt(0) === "#") return v;
    try {
      var u = new URL(v, location.href);
      if (u.origin !== location.origin) return v;
      if (/\.[a-z0-9]{1,8}$/i.test(u.pathname)) return v;
      var href = CFG.origin + u.pathname + u.search;
      var h = pad(fnv(href));
      var local = CFG.imgs && (CFG.imgs[h] || CFG.imgs[pad(fnv(u.pathname + u.search))]);
      if (local) return local;
      local = CFG.imgsByName && CFG.imgsByName[u.pathname];
      if (local) return local;
    } catch (e) {}
    return v;
  }

  function patchSrc(el) {
    try {
      var tag = el && el.tagName && el.tagName.toLowerCase();
      if (tag === "img") {
        var v = el.getAttribute("src");
        if (v) { var m = mapUrl(v); if (m !== v) el.setAttribute("src", m); }
        var srcs = el.getAttribute("srcset");
        if (srcs) {
          var parts = srcs.split(","), out = [], changed = false;
          for (var i = 0; i < parts.length; i++) {
            var seg = parts[i].trim().split(/\s+/), mm = mapUrl(seg[0]);
            if (mm !== seg[0]) { seg[0] = mm; changed = true; }
            out.push(seg.join(" "));
          }
          if (changed) el.setAttribute("srcset", out.join(","));
        }
      } else if (tag === "video") {
        var p = el.getAttribute("poster");
        if (p) { var pm = mapUrl(p); if (pm !== p) el.setAttribute("poster", pm); }
        var sv = el.getAttribute("src");
        if (sv) { var sm = mapUrl(sv); if (sm !== sv) el.setAttribute("src", sm); }
      } else if (tag === "source" && el.parentElement && el.parentElement.tagName && el.parentElement.tagName.toLowerCase() === "picture") {
        var ss = el.getAttribute("srcset");
        if (ss === null) return;
        var parts2 = ss.split(","), out2 = [], changed2 = false;
        for (var j = 0; j < parts2.length; j++) {
          var seg2 = parts2[j].trim().split(/\s+/), m2 = mapUrl(seg2[0]);
          if (m2 !== seg2[0]) { seg2[0] = m2; changed2 = true; }
          out2.push(seg2.join(" "));
        }
        if (changed2) el.setAttribute("srcset", out2.join(","));
      }
    } catch (e) {}
  }

  function scanTree(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.tagName && /^(img|video|source)$/i.test(node.tagName)) patchSrc(node);
    var list = node.querySelectorAll && node.querySelectorAll("img,video,source");
    if (list) for (var i = 0; i < list.length; i++) patchSrc(list[i]);
  }

  try {
    var SA = Element.prototype.setAttribute;
    Element.prototype.setAttribute = function (name, value) {
      if ((name === "src" || name === "srcset" || name === "poster") && typeof value === "string") {
        var mapped = name === "srcset" ? value : mapUrl(value);
        if (name === "srcset" && mapped === value) {
          var parts = value.split(","), out = [], changed = false;
          for (var i = 0; i < parts.length; i++) {
            var seg = parts[i].trim().split(/\s+/), m = mapUrl(seg[0]);
            if (m !== seg[0]) { seg[0] = m; changed = true; }
            out.push(seg.join(" "));
          }
          if (changed) mapped = out.join(",");
        }
        if (mapped !== value) value = mapped;
      }
      return SA.call(this, name, value);
    };
  } catch (e) {}
  try {
    var imgProto = window.HTMLImageElement && window.HTMLImageElement.prototype;
    if (imgProto) {
      var srcDesc = Object.getOwnPropertyDescriptor(imgProto, "src");
      if (srcDesc && srcDesc.set) {
        Object.defineProperty(imgProto, "src", {
          set: function (v) { return srcDesc.set.call(this, mapUrl(String(v))); },
          get: srcDesc.get,
          configurable: true,
        });
      }
    }
    var newFrame = window.MutationObserver ? new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) scanTree(ms[i].target);
    }) : null;
    if (newFrame) document.addEventListener("DOMContentLoaded", function () {
      scanTree(document.body);
      newFrame.observe(document.documentElement, { childList: true, subtree: true });
    });
    else document.addEventListener("DOMContentLoaded", function () { scanTree(document.body); });
  } catch (e) {}

  function remade(path) {
    var p = path.replace(/\/index\.html$/, "/").replace(/\/+$/, "") || "/";
    for (var i = 0; i < CFG.pages.length; i++) {
      var q = CFG.pages[i].split("?")[0].replace(/\/+$/, "") || "/";
      if (q === p) return true;
    }
    return /^\/_remake(\/|$)/.test(path);
  }

  document.addEventListener(
    "click",
    function (e) {
      var a = e.target && e.target.closest && e.target.closest("a[href]");
      if (!a || a.target === "_blank" || e.defaultPrevented) return;
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#" || /^(mailto|tel|javascript):/i.test(href)) return;
      var u;
      try { u = new URL(href, location.href); } catch (err) { return; }
      if (u.origin !== location.origin) return;
      if (/\.[a-z0-9]{2,5}$/i.test(u.pathname) && !/\.html?$/i.test(u.pathname)) return;
      if (!remade(u.pathname)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        location.href = CFG.origin + u.pathname + u.search + u.hash;
      }
    },
    true,
  );

  document.addEventListener(
    "submit",
    function (e) {
      var form = e.target;
      if (form && form.hasAttribute && form.hasAttribute("data-remake-live")) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      var note = document.createElement("div");
      note.textContent = "This form isn't connected yet. Tell Claude where it should send messages.";
      note.setAttribute("style", "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;background:#15171b;color:#fff;font:500 14px/1.4 system-ui,sans-serif;padding:12px 16px;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.25)");
      document.body.appendChild(note);
      setTimeout(function () { note.remove(); }, 4000);
    },
    true,
  );
})();
