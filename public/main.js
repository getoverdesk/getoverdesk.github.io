/* Overdesk site B: picks the right download for this computer, fills the
   changelog, and keeps the header and the features index in step with scrolling.
   Every download link is already in the page, built from release.json; without
   this file they all still work. The only requests made are to api.github.com,
   to pick up a release newer than the one in the page. If that fails, nothing
   changes and nothing is shown. */
(function () {
  'use strict';

  var cfg = window.OVERDESK_CONFIG || {};
  var REPO = cfg.repo || 'getoverdesk/overdesk';
  var API = 'https://api.github.com/repos/' + REPO + '/releases';
  var CACHE_KEY = 'overdesk-latest-release';
  var lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';

  var LABELS = {
    en: { windows: 'Download for Windows', mac: 'Download for macOS', linux: 'Download for Linux', unit: 'MB' },
    fr: { windows: 'Télécharger pour Windows', mac: 'Télécharger pour macOS', linux: 'Télécharger pour Linux', unit: 'Mo' }
  }[lang];
  var MONTHS = {
    en: 'January February March April May June July August September October November December'.split(' '),
    fr: 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ')
  }[lang];

  // Which file is which. Signatures, tarballs and latest.json match nothing.
  var KINDS = {
    exe: /_x64-setup\.exe$/i,
    msi: /_x64_[^/]*\.msi$/i,
    dmg: /_universal\.dmg$/i,
    appimage: /_amd64\.AppImage$/i,
    deb: /_amd64\.deb$/i,
    rpm: /\.x86_64\.rpm$/i
  };
  var MAIN_KIND = { windows: 'exe', mac: 'dmg', linux: 'appimage' };

  function detectOS() {
    var uaData = navigator.userAgentData;
    var platform = (uaData && uaData.platform) || '';
    var ua = navigator.userAgent || '';
    var probe = (platform + ' ' + ua).toLowerCase();
    // Phones and tablets cannot run the desktop app: keep the neutral button.
    if (/android|iphone|ipad|ipod|cros/.test(probe)) return null;
    if (/win/.test(probe)) return 'windows';
    if (/mac/.test(probe)) return 'mac';
    if (/linux|x11|ubuntu|fedora|debian/.test(probe)) return 'linux';
    return null;
  }

  function readCache() {
    try {
      var raw = sessionStorage.getItem(CACHE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeCache(value) {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(value));
    } catch (e) {
      /* private mode: no cache, no problem */
    }
  }

  // The newest published release, if GitHub answers. Drafts are not listed.
  function fetchRelease() {
    var cached = readCache();
    if (cached) return Promise.resolve(cached);
    return fetch(API + '/latest', { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (json) {
        var assets = {};
        (json.assets || []).forEach(function (a) {
          Object.keys(KINDS).forEach(function (kind) {
            if (!assets[kind] && KINDS[kind].test(a.name)) {
              assets[kind] = { url: a.browser_download_url, size: a.size };
            }
          });
        });
        var value = { version: String(json.tag_name || '').replace(/^v/, ''), date: json.published_at, assets: assets };
        if (!value.version || Object.keys(assets).length < Object.keys(KINDS).length) throw new Error('incomplete release');
        writeCache(value);
        return value;
      });
  }

  // "0.3.1" is newer than "0.2.4".
  function newer(a, b) {
    var x = String(a).split('.').map(Number);
    var y = String(b).split('.').map(Number);
    for (var i = 0; i < 3; i++) {
      if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
    }
    return false;
  }

  function pageVersion() {
    var el = document.querySelector('[data-release]');
    var m = el && el.textContent.match(/v(\d+\.\d+\.\d+)/);
    return m ? m[1] : '0.0.0';
  }

  function apply(release) {
    document.querySelectorAll('[data-asset]').forEach(function (a) {
      var asset = release.assets[a.getAttribute('data-asset')];
      if (asset) a.href = asset.url;
    });
    document.querySelectorAll('[data-size]').forEach(function (el) {
      var asset = release.assets[el.getAttribute('data-size')];
      if (asset && asset.size) el.textContent = Math.round(asset.size / 1e6) + '\u00a0' + LABELS.unit;
    });
    document.querySelectorAll('[data-dl="main"]').forEach(function (a) {
      ['exe', 'dmg', 'appimage'].forEach(function (kind) {
        if (release.assets[kind]) a.setAttribute('data-' + kind, release.assets[kind].url);
      });
    });
    var d = release.date ? new Date(release.date) : null;
    var when = d && !isNaN(d) ? ', ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear() : '';
    document.querySelectorAll('[data-release]').forEach(function (el) {
      el.textContent = 'v' + release.version + when;
    });
  }

  // The main button points to the installer for this system.
  function pointMain(os) {
    if (!os) return;
    document.querySelectorAll('[data-dl="main"]').forEach(function (a) {
      var url = a.getAttribute('data-' + MAIN_KIND[os]);
      if (url) a.href = url;
      var label = a.querySelector('[data-label]');
      if (label) label.textContent = LABELS[os];
    });
  }

  function init() {
    var os = detectOS();
    pointMain(os);
    if (os) {
      document.querySelectorAll('.os[data-os="' + os + '"]').forEach(function (row) {
        row.setAttribute('data-current', '');
      });
    }
    if (!document.querySelector('[data-dl="main"],[data-asset]')) return;
    fetchRelease()
      .then(function (release) {
        if (!newer(release.version, pageVersion())) return;
        apply(release);
        pointMain(os);
      })
      .catch(function () {
        /* offline or rate limited: the links in the page stay as they are */
      });
  }

  function renderSocial() {
    var cfg = (window.OVERDESK_CONFIG && window.OVERDESK_CONFIG.social) || {};
    var holder = document.getElementById('social');
    if (!holder) return;
    var NAMES = { bluesky: 'Bluesky', mastodon: 'Mastodon', x: 'X', linkedin: 'LinkedIn', youtube: 'YouTube' };
    var head = document.createElement('li');
    head.textContent = lang === 'fr' ? 'Suivre\u202f:' : 'Follow:';
    holder.appendChild(head);
    var count = 0;
    Object.keys(NAMES).forEach(function (key) {
      var url = String(cfg[key] || '').trim();
      if (!/^https:\/\//i.test(url)) return;
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = url;
      a.rel = 'me noopener';
      a.textContent = NAMES[key];
      li.appendChild(a);
      holder.appendChild(li);
      count++;
    });
    if (count) holder.hidden = false;
  }

  function renderEmails() {
    var cfg = (window.OVERDESK_CONFIG && window.OVERDESK_CONFIG.email) || {};
    document.querySelectorAll('[data-email]').forEach(function (a) {
      var addr = String(cfg[a.getAttribute('data-email')] || '').trim();
      if (!/^[^@\s]+@[^@\s]+$/.test(addr)) return;
      a.href = 'mailto:' + addr;
      a.textContent = addr;
    });
  }

  /* ---- Changelog: every release from GitHub, the static one if that fails ---- */
  var LIST_API = API + '?per_page=30';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function inline(s) {
    return esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>');
  }

  // Release notes carry both languages between <!-- lang:xx --> markers.
  function pickLang(body) {
    var parts = String(body || '').split(/<!--\s*lang:(\w+)\s*-->/);
    if (parts.length < 3) return body || '';
    for (var i = 1; i < parts.length; i += 2) {
      if (parts[i] === lang) return parts[i + 1];
    }
    return parts[2];
  }

  // A small Markdown subset: headings, lists, paragraphs, bold, code, links.
  function markdown(text) {
    var html = '';
    var list = false;
    var para = [];
    function flush() {
      if (para.length) { html += '<p>' + inline(para.join(' ')) + '</p>'; para = []; }
    }
    pickLang(text).replace(/\r/g, '').split('\n').forEach(function (line) {
      var item = line.match(/^\s*[-*]\s+(.*)$/);
      var head = line.match(/^#{1,6}\s+(.*)$/);
      if (item) {
        flush();
        if (!list) { html += '<ul>'; list = true; }
        html += '<li>' + inline(item[1]) + '</li>';
        return;
      }
      if (list && /^\s{2,}\S/.test(line)) {
        html = html.replace(/<\/li>$/, ' ' + inline(line.trim()) + '</li>');
        return;
      }
      if (list) { html += '</ul>'; list = false; }
      if (head) { flush(); html += '<h3>' + inline(head[1]) + '</h3>'; return; }
      if (!line.trim()) { flush(); return; }
      para.push(line.trim());
    });
    flush();
    if (list) html += '</ul>';
    return html;
  }

  var OPEN_COUNT = 2; /* keep in step with CHANGELOG_OPEN in src/lib/site.ts */

  function tagKey(t) {
    return String(t || '').replace(/^v?/, '').split('.').map(function (n) { return parseInt(n, 10) || 0; });
  }

  function isNewer(a, b) {
    var x = tagKey(a), y = tagKey(b);
    for (var i = 0; i < Math.max(x.length, y.length); i++) {
      if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
    }
    return false;
  }

  /* Fold a release that fell out of the two newest into a <details>, same markup as the build. */
  function fold(article) {
    if (!article || article.tagName !== 'ARTICLE') return;
    var tag = article.getAttribute('data-tag');
    var date = article.querySelector('.release-date');
    var d = document.createElement('details');
    d.className = 'release release-fold';
    d.setAttribute('data-tag', tag);
    d.innerHTML = '<summary class="release-sum"><span class="release-tag">' + esc(tag) + '</span>' +
      (date ? '<span class="release-date">' + esc(date.textContent) + '</span>' : '') + '</summary>';
    d.appendChild(article.querySelector('.release-body'));
    article.parentNode.replaceChild(d, article);
  }

  /* The page is built with every release already in it. Only when GitHub has a newer one, add it on top. */
  function renderChangelog() {
    var holder = document.querySelector('[data-changelog]');
    if (!holder) return;
    var first = holder.querySelector('[data-tag]');
    var known = first ? first.getAttribute('data-tag') : '';
    fetch(LIST_API, { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (releases) {
        var r = (releases || []).filter(function (x) { return !x.draft && !x.prerelease; })[0];
        if (!r) return;
        var tag = String(r.tag_name || '').replace(/^v?/, 'v');
        if (holder.querySelector('[data-tag="' + tag + '"]') || (known && !isNewer(tag, known))) return;
        var fmt = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
        var date = r.published_at ? fmt.format(new Date(r.published_at)) : '';
        var el = document.createElement('article');
        el.className = 'release';
        el.setAttribute('data-tag', tag);
        el.innerHTML = '<div><h2 class="release-tag">' + esc(tag) + '</h2>' +
          (date ? '<p class="release-date">' + esc(date) + '</p>' : '') +
          '<span class="release-latest">' + (lang === 'fr' ? 'Dernière version' : 'Latest') + '</span></div>' +
          '<div class="release-body">' + markdown(r.body) + '</div>';
        var old = holder.querySelector('.release-latest');
        if (old) old.parentNode.removeChild(old);
        holder.insertBefore(el, holder.firstChild);
        fold(holder.children[OPEN_COUNT]);
      })
      .catch(function () {
        /* the notes already in the page stay as they are */
      });
  }

  /* ---- Header border once the page scrolls ---- */
  function watchHeader() {
    var top = document.querySelector('.top');
    if (!top) return;
    var on = false;
    function check() {
      var now = window.scrollY > 8;
      if (now !== on) { on = now; top.classList.toggle('is-scrolled', on); }
    }
    window.addEventListener('scroll', check, { passive: true });
    check();
  }

  /* ---- Features index: mark the section in view ---- */
  function watchToc() {
    var links = document.querySelectorAll('.toc a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('is-on'); });
        var a = byId[e.target.id];
        if (a) a.classList.add('is-on');
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  /* ---- Close the mobile menu after a choice ---- */
  function closeMenu() {
    var menu = document.querySelector('.menu');
    if (!menu) return;
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) menu.removeAttribute('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) { menu.removeAttribute('open'); menu.querySelector('summary').focus(); }
    });
  }

  renderSocial();
  renderEmails();
  init();
  renderChangelog();
  watchHeader();
  watchToc();
  closeMenu();
})();
