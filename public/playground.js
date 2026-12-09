/* Overdesk site: the live formula on the home page.
   KaTeX is self-hosted (vendor/katex); nothing is fetched from elsewhere.
   Without scripts, the page shows the formula typeset at build time. */
(function () {
  'use strict';

  var root = document.querySelector('[data-pg]');
  if (!root || !window.katex) return;

  var input = root.querySelector('[data-pg-input]');
  var out = root.querySelector('[data-pg-math]');
  var state = root.querySelector('[data-pg-state]');
  var err = root.querySelector('[data-pg-err]');
  var chips = root.querySelectorAll('[data-tex]');
  var lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
  var timer = 0;

  function grow() {
    input.style.height = 'auto';
    input.style.height = input.scrollHeight + 'px';
  }

  // KaTeX messages are technical; keep only the useful part, in plain words.
  function explain(message) {
    var m = String(message || '').replace(/^KaTeX parse error:\s*/, '');
    m = m.replace(/\s*at position \d+:.*$/, '');
    if (/Undefined control sequence/.test(m)) {
      var name = (m.match(/\\[A-Za-z]+/) || [''])[0];
      return lang === 'fr'
        ? 'Commande inconnue ' + name + '. Vérifiez son orthographe.'
        : 'Unknown command ' + name + '. Check its spelling.';
    }
    if (/Expected '\}'|Unexpected end of input|Expected group/.test(m)) {
      return lang === 'fr'
        ? 'Une accolade { n’est pas refermée. Ajoutez } à la fin du groupe.'
        : 'A { brace is not closed. Add } at the end of the group.';
    }
    if (/Extra \}|Unexpected character: '\}'/.test(m)) {
      return lang === 'fr'
        ? 'Une accolade } est en trop. Supprimez-la ou ouvrez le groupe avec {.'
        : 'There is one } too many. Remove it, or open the group with {.';
    }
    return (lang === 'fr' ? 'Pas encore valide\u202f: ' : 'Not valid yet: ') + m;
  }

  // Shrink a wide formula until it fits the page, as far as half its size.
  function fit() {
    out.style.fontSize = '';
    var mark = out.firstChild;
    if (!mark) return;
    var room = out.clientWidth;
    var need = mark.scrollWidth;
    if (need > room) {
      var base = parseFloat(getComputedStyle(out).fontSize);
      out.style.fontSize = Math.max(base * 0.5, base * room / need * 0.97) + 'px';
    }
  }

  function render(sweep) {
    var tex = input.value.trim();
    var mark = document.createElement('span');
    mark.className = 'pg-mark';
    try {
      if (!tex) throw new Error(lang === 'fr' ? 'La ligne est vide. Tapez une formule.' : 'The line is empty. Type a formula.');
      window.katex.render(tex, mark, { displayMode: true, throwOnError: true, strict: 'ignore', maxSize: 20, maxExpand: 200 });
      out.replaceChildren(mark);
      out.classList.remove('is-stale');
      state.textContent = state.getAttribute('data-ok');
      state.classList.remove('is-wait');
      err.textContent = '';
      fit();
      if (sweep && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        mark.classList.add('is-sweep');
      }
    } catch (e) {
      out.classList.add('is-stale');
      state.textContent = state.getAttribute('data-wait');
      state.classList.add('is-wait');
      err.textContent = explain(e && e.message);
    }
  }

  function press(tex) {
    chips.forEach(function (c) {
      c.setAttribute('aria-pressed', c.getAttribute('data-tex') === tex ? 'true' : 'false');
    });
  }

  input.addEventListener('input', function () {
    grow();
    press(input.value.trim());
    clearTimeout(timer);
    timer = setTimeout(function () { render(false); }, 140);
  });

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var tex = chip.getAttribute('data-tex');
      input.value = tex;
      grow();
      press(tex);
      render(true);
    });
  });

  window.addEventListener('resize', function () { grow(); fit(); });
  grow();
  render(true);
})();
