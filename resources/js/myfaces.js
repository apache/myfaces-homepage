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

  var themeButton = document.querySelector('.mf-theme');
  themeButton.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  themeButton.addEventListener('click', function () {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    themeButton.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  });

  // ---------- navigation ----------
  var menuButton = document.querySelector('.mf-menu-btn');

  function setMenuOpen(open) {
    document.body.classList.toggle('mf-menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  }

  menuButton.addEventListener('click', function () {
    setMenuOpen(!document.body.classList.contains('mf-menu-open'));
  });
  document.addEventListener('click', function (e) {
    if (!document.body.classList.contains('mf-menu-open')) return;
    if (!e.target.closest('.mf-menu-btn, .sidebar') || e.target.closest('.sidebar a')) {
      setMenuOpen(false);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('mf-menu-open')) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  document.querySelector('.skip-link').addEventListener('click', function (e) {
    e.preventDefault();
    var article = document.querySelector('.markdown-section');
    if (article) {
      article.tabIndex = -1;
      article.focus();
    }
  });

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
      btn.setAttribute('aria-label', 'Copy code');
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
    document.body.dataset.section = section;
    document.querySelectorAll('.mf-nav a').forEach(function (a) {
      if (a.dataset.section === section) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }

  function slug(text) {
    if (window.Docsify && window.Docsify.slugify) {
      window.Docsify.slugify.clear && window.Docsify.slugify.clear();
      return window.Docsify.slugify(text);
    }
    return encodeURIComponent(text.toLowerCase().trim().replace(/\s+/g, '-'));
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

    article.querySelectorAll('.mf-tabs').forEach(function (list) {
      var tabs = Array.from(list.querySelectorAll('[role="tab"]'));
      function selectTab(tab) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
          article.querySelector('#' + t.getAttribute('aria-controls')).hidden = !on;
        });
      }
      selectTab(tabs[0]);
      tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () { selectTab(tab); });
        tab.addEventListener('keydown', function (e) {
          var next;
          if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
          else if (e.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = tabs.length - 1;
          else return;
          e.preventDefault();
          selectTab(tabs[next]);
          tabs[next].focus();
        });
      });
    });

    loadNews(article.querySelector('#mf-news'));
  }

  // The Core and Tobago news pages use different heading levels and separators.
  function parseRelease(heading) {
    var match = heading.match(/^([A-Z][a-z]+ \d{1,2}, \d{4})\s+(?:-\s+)?((?:MyFaces Core|Apache Tobago) .+)$/);
    if (!match) return null;
    var date = new Date(match[1]);
    return isNaN(date) ? null : { date: date, label: match[1], title: match[2] };
  }

  function releaseDate(item) {
    var time = document.createElement('time');
    time.textContent = item.label;
    return time;
  }

  function formatReleaseHeadings(article) {
    article.querySelectorAll('h2 .anchor span, h3 .anchor span').forEach(function (span) {
      var item = parseRelease(span.textContent);
      if (item) span.replaceChildren(releaseDate(item), item.title);
    });
  }

  function latestRelease(page, prefix) {
    return fetch(page + '.md').then(function (response) {
      return response.ok ? response.text() : '';
    }).then(function (md) {
      for (var line of md.split(/\r?\n/)) {
        if (!line.startsWith(prefix)) continue;
        var heading = line.slice(prefix.length).trim();
        var item = parseRelease(heading);
        if (item) {
          item.href = '#/' + page + '?id=' + slug(heading);
          return item;
        }
      }
    }).catch(function () { return null; });
  }

  function loadNews(target) {
    if (!target || !window.fetch) return;
    Promise.all([latestRelease('news', '## '), latestRelease('tobago', '### ')]).then(function (releases) {
      var items = releases.filter(Boolean);
      if (!items.length) return;
      items.sort(function (a, b) { return b.date - a.date; });
      target.replaceChildren();
      items.forEach(function (item) {
        var link = document.createElement('a');
        link.href = item.href;
        var title = document.createElement('strong');
        title.textContent = item.title.replace(/ released$/i, '').replace(/^Apache Tobago/, 'MyFaces Tobago');
        link.append(releaseDate(item), title);
        target.appendChild(link);
      });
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
    '<p>Copyright &copy; 2002-' + year + ' The Apache Software Foundation. Licensed under the ',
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

      setMenuOpen(false);
      var h1 = document.querySelector('.markdown-section h1, .markdown-section h2');
      document.title = isHome || !h1 ? 'Apache MyFaces' : h1.textContent.trim() + ' – Apache MyFaces';

      var article = document.querySelector('.markdown-section');
      if (!article) return;
      article.querySelectorAll('table').forEach(function (table) {
        if (table.closest('.mf-table-scroll')) return;
        var wrapper = document.createElement('div');
        wrapper.className = 'mf-table-scroll';
        wrapper.tabIndex = 0;
        table.before(wrapper);
        wrapper.appendChild(table);
      });
      addCopyButtons(article);
      if (isHome) initHome(article);
      if (path === '/news' || path === '/tobago') formatReleaseHeadings(article);

      // external links open in a new tab, in the sidebar too
      document.querySelectorAll('.sidebar-nav a[href^="http"]').forEach(function (a) {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener');
      });
    });

    hook.ready(function () {
      document.querySelector('.sidebar').id = 'mf-sidebar';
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
          input.addEventListener('focus', function () {
            setMenuOpen(false);
            search.classList.add('mf-open');
            var panel = search.querySelector('.results-panel');
            if (input.value && panel && panel.children.length) panel.classList.add('show');
          });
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
            search.classList.remove('mf-open');
          }
        });
        search.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') {
            var panel = search.querySelector('.results-panel');
            if (panel) panel.classList.remove('show');
            search.classList.remove('mf-open');
            input && input.blur();
          }
        });
      }
    });
  };
})();
