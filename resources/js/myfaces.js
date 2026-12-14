/*
 * Licensed to the Apache Software Foundation (ASF) under one or more
 * contributor license agreements.  See the NOTICE file distributed with
 * this work for additional information regarding copyright ownership.
 * The ASF licenses this file to You under the Apache License, Version 2.0
 * (the "License"); you may not use this file except in compliance with
 * the License.  You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/* Site behaviour: theme toggle, header navigation, search placement,
   copy buttons, home page widgets. Loaded before docsify.min.js. */
(function () {
  'use strict';

  var root = document.documentElement;

  // ---------- theme ----------
  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('mf-theme', theme); } catch (e) { /* ignore */ }
  }

  document.addEventListener('click', function (e) {
    var themeBtn = e.target.closest('.mf-theme');
    if (themeBtn) {
      setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
      return;
    }
    // tap on the dimmed backdrop closes the sidebar on tablets; below 600px
    // Docsify does this itself with its own click handler on body
    if (document.body.classList.contains('close') && window.innerWidth <= 860 && window.innerWidth > 600
        && !e.target.closest('.sidebar') && !e.target.closest('.mf-header')) {
      document.body.classList.remove('close');
    }
  });

  // the menu button toggles the sidebar; captured early so Docsify's body
  // click handler does not toggle it straight back
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.mf-menu-btn')) {
      e.stopPropagation();
      document.body.classList.toggle('close');
    }
  }, true);

  // "/" focuses the search box
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    var input = document.querySelector('.mf-search-slot .search input');
    if (input) {
      e.preventDefault();
      input.focus();
    }
  });

  // ---------- helpers ----------
  var COPY_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';

  function addCopyButtons(scope) {
    scope.querySelectorAll('pre').forEach(function (pre) {
      if (pre.querySelector('.mf-copy')) return;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mf-copy';
      btn.innerHTML = COPY_ICON + '<span>Copy</span>';
      btn.addEventListener('click', function () {
        var code = pre.querySelector('code');
        var text = (code || pre).innerText;
        var done = function () {
          btn.classList.add('done');
          btn.querySelector('span').textContent = 'Copied';
          setTimeout(function () {
            btn.classList.remove('done');
            btn.querySelector('span').textContent = 'Copy';
          }, 1600);
        };
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(done);
        } else {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
          document.body.removeChild(ta);
        }
      });
      pre.insertBefore(btn, pre.firstChild);
    });
  }

  function markActiveNav(path) {
    var section = '';
    if (/^\/core|^\/releaseVerification|^\/oldVersions/i.test(path)) section = 'core';
    else if (/^\/tobago/i.test(path)) section = 'tobago';
    else if (/^\/news/i.test(path)) section = 'news';
    else if (/^\/community/i.test(path)) section = 'community';
    document.querySelectorAll('.mf-nav a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-section') === section);
    });
  }

  function slug(text) {
    if (window.Docsify && window.Docsify.slugify) {
      window.Docsify.slugify.clear && window.Docsify.slugify.clear();
      return window.Docsify.slugify(text);
    }
    return encodeURIComponent(text.toLowerCase().trim().replace(/\s+/g, '-'));
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  // ---------- home page widgets ----------
  function initHome(article) {
    if (window.Prism) {
      article.querySelectorAll('.mf-showcase code, .mf-install code').forEach(function (el) {
        window.Prism.highlightElement(el);
      });
    }

    // live preview of the ajax example
    var input = article.querySelector('#mf-live-name');
    var output = article.querySelector('#mf-live-out');
    if (input && output) {
      var render = function () {
        output.textContent = 'Hello, ' + (input.value || '') + '!';
      };
      input.addEventListener('input', render);
      render();
    }

    // install tabs
    article.querySelectorAll('.mf-install').forEach(function (box) {
      var tabs = box.querySelectorAll('[role="tab"]');
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          tabs.forEach(function (t) {
            var on = t === tab;
            t.setAttribute('aria-selected', on ? 'true' : 'false');
            box.querySelector('#' + t.getAttribute('aria-controls')).hidden = !on;
          });
        });
      });
    });

    loadNews(article.querySelector('#mf-news'));
  }

  function parseNews(md, page, pattern) {
    var items = [];
    md.split(/\r?\n/).forEach(function (line) {
      var m = line.match(pattern);
      if (!m) return;
      var heading = line.replace(/^#+\s*/, '').trim();
      var date = new Date(m[1]);
      if (isNaN(date)) return;
      items.push({ date: date, label: m[1], title: m[2].trim(), href: '#/' + page + '?id=' + slug(heading) });
    });
    return items;
  }

  function loadNews(target) {
    if (!target || !window.fetch) return;
    Promise.all([
      fetch('news.md').then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }),
      fetch('tobago.md').then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; })
    ]).then(function (res) {
      var items = parseNews(res[0], 'news', /^##\s+([A-Z][a-z]+ \d{1,2}, \d{4})\s*-\s*(.+)$/)
        .concat(parseNews(res[1], 'tobago', /^###\s+([A-Z][a-z]+ \d{1,2}, \d{4})\s+(.+)$/));
      if (!items.length) return;
      items.sort(function (a, b) { return b.date - a.date; });
      target.innerHTML = items.slice(0, 3).map(function (it) {
        return '<a href="' + it.href + '"><time>' + escapeHtml(it.label) + '</time><strong>'
          + escapeHtml(it.title) + '</strong></a>';
      }).join('');
    });
  }

  // ---------- footer ----------
  var year = new Date().getFullYear();
  var FOOTER = [
    '<footer class="mf-footer">',
    '<div class="mf-footer-logos">',
    '<a href="https://www.apache.org/" aria-label="The Apache Software Foundation"><img class="asf-logo" src="resources/images/apache-small.png" alt="The Apache Software Foundation"></a>',
    '</div>',
    '<nav aria-label="Apache Software Foundation">',
    '<a href="https://www.apache.org/">Foundation</a>',
    '<a href="https://www.apache.org/events/current-event.html">Events</a>',
    '<a href="https://www.apache.org/licenses/">License</a>',
    '<a href="https://www.apache.org/security/">Security</a>',
    '<a href="https://www.apache.org/foundation/sponsorship.html">Sponsorship</a>',
    '<a href="https://www.apache.org/foundation/thanks.html">Thanks</a>',
    '<a href="https://privacy.apache.org/policies/privacy-policy-public.html">Privacy</a>',
    '</nav>',
    '<p>Copyright &copy; 2002-' + year + ' The Apache Software Foundation, Licensed under the ',
    '<a href="https://www.apache.org/licenses/">Apache License, Version 2.0</a>.</p>',
    '<p>Apache MyFaces, Apache Tobago, Apache, the Apache feather logo, and the Apache MyFaces project logos are either registered trademarks or trademarks of The Apache Software Foundation in the United States and other countries.</p>',
    '</footer>'
  ].join('');

  // ---------- docsify plugin ----------
  window.MyFacesPlugin = function (hook, vm) {
    hook.afterEach(function (html) {
      return html + FOOTER;
    });

    hook.doneEach(function () {
      var path = (vm.route && vm.route.path) || '/';
      var isHome = path === '/' || path === '/home';
      document.body.classList.toggle('mf-home', isHome);
      markActiveNav(path);

      var h1 = document.querySelector('.markdown-section h1');
      document.title = isHome || !h1 ? 'Apache MyFaces' : h1.textContent.trim() + ' – Apache MyFaces';

      var article = document.querySelector('.markdown-section');
      if (!article) return;
      addCopyButtons(article);
      if (isHome) initHome(article);

      // external links open in a new tab, in the sidebar too
      document.querySelectorAll('.sidebar-nav a[href^="http"]').forEach(function (a) {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener');
      });
    });

    hook.ready(function () {
      var search = document.querySelector('.sidebar .search');
      var slot = document.querySelector('.mf-search-slot');
      if (search && slot) {
        slot.appendChild(search);
        var input = search.querySelector('input');
        if (input) {
          input.setAttribute('aria-label', 'Search');
          search.addEventListener('click', function (e) {
            if (!e.target.closest('.results-panel') && !e.target.closest('.clear-button')) input.focus();
          });
          input.addEventListener('focus', function () { search.classList.add('mf-open'); });
          input.addEventListener('blur', function () {
            if (!input.value) search.classList.remove('mf-open');
          });
        }
        // close results when clicking elsewhere or picking a result
        document.addEventListener('click', function (e) {
          var panel = search.querySelector('.results-panel');
          if (!panel) return;
          if (!search.contains(e.target) || e.target.closest('.matching-post a')) {
            panel.classList.remove('show');
          }
        });
        search.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') {
            var panel = search.querySelector('.results-panel');
            if (panel) panel.classList.remove('show');
            input && input.blur();
          }
        });
      }
    });
  };
})();
