(function () {
  var T = {
    dufault: { rel: '7th great-grandfather',
      gp: [['Gilles Dufaut','1645–1706','m','new','Strong source'], ['Françoise Simon','1646–1699','f','new','Strong source'], ['Nicolas Perrot','c. 1644–1717','m','new','Probable'], ['Madeleine Raclot','d. 1724','f','new','Probable']],
      p: [['François Dufaut','b. 1680','m','new','Record confirmed'], ['Françoise Perrot','c. 1680–1744','f','new','Strong source']],
      root: ['Louis Dufault','b. 1721','m','known'],
      below: [['Nicolas Dufault','1750–1835','m','known'], ['Joseph Defoe','b. 1782','m','known','Baptism record found'],
              ['Francis Defoe','b. 1814, Kingston','m','known'], ['Joseph Defoe','1846–1923, Bay City','m','known'],
              { couple: [['Lucy Faith Defoe','1872–1941','f','known'], ['George Hollis Whitehouse','1871–1964','m','known','',{ photo: 'photos/av-whitehouse-george-hollis.jpg', ref: '#n44' }]] },
              { couple: [['Gwen Whitehouse','1901–1991','f','known'], ['George L. Strehlke Sr.','1897–1962','m','known']] }],
      more: 'George Jr., then Brian, then Alexander' },
    brien: { rel: '7th great-grandmother',
      gp: [['Louis Brien dit Desrochers','1639–1708','m','new','Strong source'], ['Suzanne Bouvier','b. 1664','f','new','Strong source'], ['Nicolas Desroches','b. 1652','m','new','Strong source'], ['Jeanne Perthuis','b. 1673','f','new','Strong source']],
      p: [['Louis Brien','b. 1682','m','new','Record confirmed'], ['Catherine Desrochers','L’Assomption','f','new','Record confirmed']],
      root: ['Françoise-Élisabeth Brien','b. 1722','f','known'],
      below: [['Nicolas Dufault','1750–1835','m','known']],
      more: '8 more generations to Alexander' },
    sarault: { rel: '7th great-grandmother',
      gp: [['Jean Sarrot dit Laviolette','mason','m','new','Strong source'], ['Catherine Brossard','b. 1668','f','new','Strong source'], ['Charles Rose','1679–1745','m','known','Appears twice in the tree'], ['Marie Patenaude','1686–1737','f','known','Appears twice in the tree']],
      p: [['Jean Sareau dit Laviolette','b. 1704','m','new','Strong source'], ['Marie-Thérèse Rose','1708–1771','f','new','Strong source']],
      root: ['Marie Louise Sarault','b. 1743','f','known'],
      below: [['Marie-Louise Rousseau','1766–1832','f','known'], ['Joseph Defoe','b. 1782','m','known','Baptism record found']],
      more: '7 more generations to Alexander' },
    willson: { rel: '8th great-grandfather',
      gp: [['Jeremiah Willson','Block Island','m','new','Probable'], [null,'','f','open'], ['Joseph Ogden','','m','new','Strong source'], ['Susanna','surname unknown','f','new','Strong source']],
      p: [['Samuel Willson','d. 1751','m','new','Strong source'], ['Susanna Ogden','d. 1770','f','new','Strong source']],
      root: ['Samuel Willson','1718–1756','m','known'],
      below: [['Benjamin Wilson Sr.','b. 1741','m','known']],
      more: '9 more generations, through Lucy Covey, to Alexander' },
    lyon: { rel: '9th great-grandfather',
      gp: [[null,'','m','open'], [null,'','f','open'], ['John Ogden','to Stamford 1641','m','new','Strong source'], ['Jane Bond','Southampton','f','new','Strong source']],
      p: [['Thomas Lyon Jr.','Byram Neck','m','new','Strong source'], ['Abigail Ogden','Greenwich','f','new','Strong source']],
      root: ['Thomas Lyon','c. 1689–1770','m','known'],
      below: [['Phebe Lyon','b. 1720','f','known']],
      more: '10 more generations to Alexander' },
    covey: { rel: '7th great-grandfather',
      p: [['Hope Covey','d. 1704','m','new','Strong source'], ['Mary','maiden name unknown','f','new','Strong source']],
      root: ['James Covey','d. 1729','m','known'],
      below: [['Joseph Covey Sr.','','m','known']],
      more: '8 more generations to Alexander' },
    cressey: { rel: '6th great-grandmother',
      p: [['John Cressey','Rowley','m','new','Strong source'], ['Sarah','Rowley','f','new','Strong source']],
      root: ['Lucy Cressey','b. 1736','f','known'],
      below: [['Asa Andrews','1757–1833','m','known']],
      more: '7 more generations to Alexander' },
    sarni: { rel: 'great-grandmother',
      gp: [['Carmine Sarno','b. c. 1838','m','fixed','Record confirmed'], ['Carmela Lapio','b. c. 1840','f','fixed','Record confirmed'], ['Nicola Liberto','d. 1890','m','fixed','Record confirmed'], ['Consolata Mattia','b. c. 1831','f','fixed','Record confirmed']],
      p: [['Mattio Sarni','1876–1951','m','known','Birth date corrected'], ['Maria Grazia Liberto','1870–1961','f','known','Birth date corrected']],
      root: ['Angelica Sarni','1905–1991','f','known'],
      below: [['Gloria Bonando','b. 1936','f','known']],
      more: 'Brian, then Alexander' },
    liberto: { rel: '3rd great-grandfather',
      p: [['Giovanni Liberto','died before 1865','m','new','Record confirmed'], ['Gaetana Venafra','died before 1890','f','new','Record confirmed']],
      root: ['Nicola Liberto','d. 29 Dec 1890','m','fixed','Record confirmed'],
      below: [['Maria Grazia Liberto','1870–1961','f','known']],
      more: 'Angelica Sarni, Gloria, Brian, then Alexander' },
    bonante: { rel: '5th great-grandfather',
      p: [['Michele Bonante','Loseto','m','new','Record confirmed'], ['Caterina Mico','Loseto','f','new','Record confirmed']],
      root: ['Saverio Bonante','1762–1812','m','known'],
      below: [['Vito Francesco Bonante','b. 1806','m','known']],
      more: '6 more generations to Alexander' },
    campanelli: { rel: '3rd great-grandfather',
      p: [['Michele Campanelli','1813–1881','m','known'], ['Anna Carone','1820–1902','f','new','Probable']],
      root: ['Salvatore Campanelli','1842–1923','m','known','Two pages to merge'],
      below: [['Rosa Campanelli','1876–1945','f','known']],
      more: '4 more generations to Alexander' },
    ryan: { rel: '2nd great-grandfather',
      p: [['John Ryan','farmer, Tipperary','m','new','Record confirmed'], [null,'','f','open']],
      root: ['Michael Ryan','1848–1905','m','known'],
      below: [['Nora Catherine Ryan','1897–1994','f','known'], ['Donald Hugo Johnson','1931–2017','m','known']],
      more: 'Alexander’s mother, then Alexander' },
    banta: { rel: '7th great-grandfather',
      gp: [['Hendrick Banta','b. 1696','m','known'], ['Geertruy Terhune','b. 1694','f','known'], ['Samuel Demarest','b. 1707','m','new','Strong source'], ['Lea Demarest','b. 1713','f','new','Strong source']],
      p: [['Henry Banta','b. 1721','m','known'], ['Antie Demarest','bp. 1733','f','fixed','Strong source']],
      root: ['John Banta','1756–1816','m','known'],
      below: [['Henry Banta','d. 1837','m','known','Probable son'], ['Martha Banta','c. 1802–1870s','f','known']],
      more: '7 more generations, through Sula Stewart, to Alexander' },
    terhune: { rel: '9th great-grandmother',
      gp: [['Albert Albertse Terhune','c. 1619–1685','m','new','Probable'], ['Geertje Dirks','d. 1693','f','new','Probable'], ['Jan Brickers','New Netherland','m','new','Probable'], ['Geertie Fonda','New Netherland','f','new','Probable']],
      p: [['Albert Terhune Jr.','m. c. 1693','m','known','Two pages to merge'], ['Weyntie Becker','c. 1667–1705','f','new','Probable']],
      root: ['Geertruy Terhune','b. 1694','f','known'],
      below: [['Henry Banta','b. 1721','m','known'], ['John Banta','1756–1816','m','known']],
      more: '9 more generations to Alexander' }
  };

  function ord(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function relLabel(n, g) {
    var base = g === 'f' ? 'mother' : 'father';
    if (n <= 0) return 'Grand' + base;
    if (n === 1) return 'Great-grand' + base;
    return ord(n) + ' great-grand' + base;
  }
  function rootN(t) { var m = t.match(/(\d+)(st|nd|rd|th) great-grand/); if (m) return +m[1]; return t.indexOf('great-grand') >= 0 ? 1 : 0; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  function card(d, col, row, n, extraCls) {
    var name = d[0], dates = d[1], g = d[2], kind = d[3], note = d[4] || '';
    var c = el('div', 'gc ' + kind + ' ' + g + (extraCls ? ' ' + extraCls : ''));
    c.style.gridColumn = col + ' / span 2';
    c.style.gridRow = row;
    if (kind === 'open') {
      var o = el('span', 'av', '?'); o.setAttribute('aria-hidden', 'true'); c.appendChild(o);
      c.appendChild(el('span', 'nm', 'Not yet found'));
      c.appendChild(el('span', 'dt', g === 'f' ? 'mother' : 'father'));
    } else if (d[5] && d[5].photo) {
      var img = el('img', 'av photo'); img.decoding = 'async'; img.src = d[5].photo; img.alt = ''; img.setAttribute('aria-hidden', 'true');
      c.appendChild(img);
      c.dataset.photo = d[5].photo; c.dataset.photoref = d[5].ref || '';
      c.appendChild(el('span', 'nm', name));
      if (dates) c.appendChild(el('span', 'dt', dates));
      if (note) c.appendChild(el('span', 'cf', note));
    } else {
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'av'); svg.setAttribute('viewBox', '0 0 40 40'); svg.setAttribute('aria-hidden', 'true');
      var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', g === 'f' ? '#av-f' : '#av-m'); svg.appendChild(use); c.appendChild(svg);
      c.appendChild(el('span', 'nm', name));
      if (dates) c.appendChild(el('span', 'dt', dates));
      if (note) c.appendChild(el('span', 'cf', note));
      if (kind === 'new') c.appendChild(el('span', 'tag new', 'New'));
      if (kind === 'fixed' || /corrected|merge|twice/i.test(note)) c.appendChild(el('span', 'tag fixed', kind === 'fixed' ? 'Fixed' : (/twice/i.test(note) ? 'Link' : (/merge/i.test(note) ? 'Merge' : 'Fixed'))));
    }
    if (n != null) c.dataset.rel = relLabel(n, g);
    c.setAttribute('tabindex', '0');
    c.setAttribute('role', 'button');
    c.setAttribute('aria-haspopup', 'dialog');
    c.setAttribute('aria-label', (kind === 'open' ? (g === 'f' ? 'Mother' : 'Father') + ' not yet found' : name) + '. Show details');
    return c;
  }

  function build(mount) {
    var t = T[mount.dataset.tree]; if (!t) return;
    var fig = mount.closest('figure');
    var refs = fig ? Array.prototype.map.call(fig.querySelectorAll('figcaption sup.fn a'), function (a) { return a.getAttribute('href'); }).join(' ') : '';
    var captionEl = fig && fig.querySelector('figcaption');
    var caption = '';
    if (captionEl) {
      var captionCopy = captionEl.cloneNode(true);
      captionCopy.querySelectorAll('sup.fn').forEach(function (note) { note.remove(); });
      caption = captionCopy.textContent.trim();
    }
    var n0 = rootN(t.rel);
    var grid = el('div', 'gt-grid');
    var row = 1, links = [];
    var gpCards = null, pCards, rootCard, belowCards = [];
    if (t.gp) {
      gpCards = t.gp.map(function (d, i) { return card(d, 1 + i * 2, row, n0 + 2); });
      row++;
    }
    pCards = [card(t.p[0], 2, row, n0 + 1), card(t.p[1], 6, row, n0 + 1)];
    row++;
    rootCard = card(t.root, 4, row, n0, 'root');
    row++;
    var belowUnits = [];
    t.below.forEach(function (d, i) {
      if (d.couple) {
        var a = card(d.couple[0], 2, row, n0 - 1 - i), b = card(d.couple[1], 6, row, n0 - 1 - i);
        belowCards.push(a, b); belowUnits.push([a, b]);
      } else {
        var cc = card(d, 4, row, n0 - 1 - i); belowCards.push(cc); belowUnits.push([cc]);
      }
      row++;
    });
    var more = el('div', 'gt-more', '↓ ' + t.more); more.style.gridRow = row;

    var all = (gpCards || []).concat(pCards, [rootCard], belowCards);
    all.forEach(function (c) { grid.appendChild(c); c.dataset.refs = (refs + ' ' + (c.dataset.photoref || '')).trim(); c.dataset.caption = caption; });
    grid.appendChild(more);

    // child names for the panel
    if (gpCards) { gpCards[0].dataset.child = gpCards[1].dataset.child = t.p[0][0]; gpCards[2].dataset.child = gpCards[3].dataset.child = t.p[1][0]; }
    pCards[0].dataset.child = pCards[1].dataset.child = t.root[0];
    function bloodName(d) { return d ? (d.couple ? d.couple[0][0] : d[0]) : ''; }
    rootCard.dataset.child = bloodName(t.below[0]);
    belowUnits.forEach(function (u, i) { u.forEach(function (c) { c.dataset.child = bloodName(t.below[i + 1]); }); });

    if (gpCards) { links.push([gpCards[0], gpCards[1], pCards[0]]); links.push([gpCards[2], gpCards[3], pCards[1]]); }
    links.push([pCards[0], pCards[1], rootCard]);
    var units = [[rootCard]].concat(belowUnits, [[more]]);
    for (var i = 0; i < units.length - 1; i++) {
      var u = units[i], nxt = units[i + 1][0];
      links.push(u.length === 2 ? [u[0], u[1], nxt] : [u[0], null, nxt]);
    }

    drawLinks(mount, grid, links);
  }

  function buildStrelke(mount) {
    const rows = [
      [
        [8, ['Christian Strelke', 'Smith in Gross Palubin', 'm', 'fixed', 'Record confirmed'], '#n76 #n86 #n96', 'Father of Gottfried and his sisters', '', '', 'He died before Eva in 1831. Adam stood godfather to Gottfried. Christian’s parents, siblings and relationship to Adam remain unverified.'],
        [11, ['Eva Strelke', 'c. 1764–1831', 'f', 'fixed', 'Record confirmed'], '#n76 #n86 #n95 #n99', 'Mother of Gottfried and his sisters', '', '', 'Her burial age of 67 gives the approximate birth year. The entry lists one surviving son and one surviving daughter, both unnamed. No baptism in the pages examined could be identified as hers. Her parents and siblings remain unknown.'],
      ],
      [
        [3, ['Constantia Strelke', 'b. 1792', 'f', 'new', 'Record confirmed'], '#n77', 'Gottfried’s sister', 'd18'],
        [8, ['Gottfried Strehlke', '1795–1856', 'm', 'known', 'Birth date corrected'], '#n76 #n74', 'Son of Christian and Eva', 'd18', 'root'],
        [10, ['Florentine Engler', 'm. 1822', 'f', 'known', 'Record confirmed'], '#n74', 'Gottfried’s wife'],
        [12, ['Eleonora Strelke', 'b. 1798', 'f', 'new', 'Baptism page and index'], '#n77', 'Gottfried’s sister', 'd18'],
        [14, ['Florentina Strelke', 'b. 1801', 'f', 'new', 'Record confirmed'], '#n77', 'Gottfried’s sister', 'd18'],
        [16, ['Anna Catharina Strelke', 'd. 1807, age 3', 'f', 'new', 'Baptism and burial indexes'], '#n77', 'Gottfried’s sister', 'd18'],
      ],
      [
        [1, ['Gottlieb Strehlke', 'b. 1823', 'm', 'new', 'Record confirmed'], '#n71 #n74', 'Julius’s brother', 'd17'],
        [3, ['Johann August Strehlke', 'b. and d. 1826', 'm', 'new', 'Record confirmed'], '#n71 #n91', 'Julius’s brother', 'd17'],
        [5, ['Gottfried Strehlke (the younger)', 'b. 1827', 'm', 'known', 'Record confirmed'], '#n71', 'Julius’s brother'],
        [7, ['Henriette Amalie Strehlke', 'b. Nov. 1831', 'f', 'known', 'Birth date corrected'], '#n71 #n74', 'Julius’s sister', 'd17'],
        [9, ['Ferdinand Ludwig Strehlke', 'b. 1834', 'm', 'known', 'Strong inference'], '#n71 #n74 #n9', 'Julius’s likely brother', '', 'inferred', 'The baptism names Florentine Engler but gives the father’s first name as Gottlieb. Gottfried’s burial register lists a son Ferdinand, and Julius’s biography names a brother Ferdinand.'],
        [11, ['Julius Leopold Strehlke', '1837–1904', 'm', 'known', 'Record confirmed'], '#n69 #n9', 'Son of Gottfried and Florentine', '', 'root'],
        [13, ['Caroline Florentine Strehlke', 'b. 1840', 'f', 'known', 'Record confirmed'], '#n74', 'Julius’s sister'],
        [15, ['Augustine Louise Strehlke', 'b. 1844', 'f', 'known', 'Record confirmed'], '#n74', 'Julius’s sister'],
      ],
      [
        [11, ['Louis Ferdinand Strehlke', '1874–1952', 'm', 'known', '1905 biography'], '#n9', 'Julius’s son'],
      ],
    ];
    const grid = el('div', 'gt-grid');
    const [parents, family, children, [louis]] = rows.map((row, index) => row.map(
      ([column, details, refs, relation, decision, style, caption]) => {
        const person = card(details, column, index + 1, null, style);
        person.dataset.refs = refs;
        person.dataset.familyRel = relation;
        if (decision) person.dataset.decision = decision;
        if (caption) person.dataset.caption = caption;
        grid.appendChild(person);
        return person;
      }
    ));
    const more = el('div', 'gt-more', 'Later Strehlke generations');
    more.style.gridRow = rows.length + 1;
    grid.appendChild(more);

    const [, gottfried, florentine] = family;
    const julius = children[5];
    drawLinks(mount, grid, [
      [...parents, family.filter((person) => person !== florentine)],
      [gottfried, florentine, children],
      [julius, null, louis],
      [louis, null, more],
    ]);

    const scroller = mount.parentElement;
    const lineCenter = (gottfried.offsetLeft + julius.offsetLeft + julius.offsetWidth) / 2;
    scroller.scrollLeft = lineCenter - scroller.clientWidth / 2;
  }

  function drawLinks(mount, grid, links) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'gt-lines'); svg.setAttribute('aria-hidden', 'true');
    var solid = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    var inferred = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    inferred.setAttribute('class', 'inferred');
    svg.append(solid, inferred);
    mount.appendChild(svg);
    mount.appendChild(grid);

    function draw() {
      var box = mount.getBoundingClientRect();
      var d = '', dashed = '';
      function r(e) { var b = e.getBoundingClientRect(); return { cx: b.left - box.left + b.width / 2, top: b.top - box.top, bottom: b.bottom - box.top }; }
      links.forEach(function (L) {
        var a = r(L[0]);
        if (L[1]) {
          var b = r(L[1]);
          var children = [].concat(L[2]);
          var positions = children.map(r);
          var y = (Math.max(a.bottom, b.bottom) + Math.min(...positions.map((c) => c.top))) / 2;
          var mid = (a.cx + b.cx) / 2;
          d += 'M' + a.cx + ' ' + a.bottom + 'V' + y + 'H' + b.cx + 'V' + b.bottom;
          var confirmed = positions.filter((c, i) => !children[i].classList.contains('inferred'));
          var left = Math.min(mid, ...confirmed.map((c) => c.cx));
          var right = Math.max(mid, ...confirmed.map((c) => c.cx));
          d += 'M' + left + ' ' + y + 'H' + right;
          positions.forEach((c, i) => {
            if (children[i].classList.contains('inferred')) {
              var start = Math.min(right, Math.max(left, c.cx));
              dashed += 'M' + start + ' ' + y + 'H' + c.cx + 'V' + c.top;
            } else {
              d += 'M' + c.cx + ' ' + y + 'V' + c.top;
            }
          });
        } else {
          var c = r(L[2]);
          var y2 = a.bottom + (c.top - a.bottom) / 2;
          d += 'M' + a.cx + ' ' + a.bottom + 'V' + y2 + 'H' + c.cx + 'V' + c.top;
        }
      });
      solid.setAttribute('d', d);
      inferred.setAttribute('d', dashed);
    }
    draw();
    if (window.ResizeObserver) new ResizeObserver(draw).observe(mount); else window.addEventListener('resize', draw);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  }

  document.querySelectorAll('.gt[data-tree]').forEach(function (mount) {
    if (mount.dataset.tree === 'strelke') buildStrelke(mount);
    else build(mount);
  });
})();

(function () {
  var sheet = document.getElementById('sheet');
  var bodyEl = document.getElementById('sheet-body');
  var backdrop = document.getElementById('sheet-backdrop');
  var closeBtn = document.getElementById('sheet-close');
  var lastCard = null;

  var CHANGES = {
    'Christian Strelke': { was: ['Adam Strehlke', 'Innkeeper of Niedamowo, listed as Gottfried’s father'], now: ['Christian Strelke', 'Smith at Gross Palubin (Palbin) in 1795'], why: 'Named as father in Gottfried’s baptism, Neu Paleschken 1795 no. 17. Adam is named there as a godfather; the child of 1798 in the tree is Adam’s son Gottlieb.' },
    'Eva Strelke': { was: ['Constantia Achendorf', 'Listed as Gottfried’s mother'], now: ['Eva, née Strelke', 'Died 27 October 1831'], why: 'Gottfried’s baptism names her as his mother. Her 1831 burial independently gives her maiden name and identifies her as the widow of Christian Strelke, smith of Palubin.' },
    'Gottfried Strehlke': { was: ['Born 23 Dec 1798', 'Niedamowo; baptised 26 Dec 1798'], now: ['Born 2 Dec 1795', 'Gross Palubin; baptised 6 Dec 1795'], why: 'His baptism, Neu Paleschken 1795 no. 17, agrees to the day with his age at burial in 1856. The 1798 baptism is of Adam’s son Gottlieb.' },
    'Carmine Sarno': { was: ['Carmeno Sarni', 'Placeholder page: no dates, place given only as “Italy”'], now: ['Carmine Sarno', 'Farm labourer, about 38 in 1876, of Paternopoli'], why: 'Named as Mattio’s father in Mattio’s birth act (Paternopoli, no. 42 of 1876).' },
    'Carmela Lapio': { was: ['Carmenella L’Apio', 'Placeholder page: no dates'], now: ['Carmela Lapio', 'About 36 in 1876, of Paternopoli'], why: 'Named as Mattio’s mother in the same birth act. Lapio is the surname; “L’Apio” was a misreading.' },
    'Nicola Liberto': { was: ['Felice Liberto', 'Listed as Maria’s father, from her California death certificate'], now: ['Nicola Liberto, son of Giovanni and Gaetana Venafra', 'Farm worker, died 29 Dec 1890 at Paternopoli'], why: 'Named as father in Maria’s 1870 birth act, her 1894 marriage act and her brother Felice’s acts. His own death act (no. 47 of 1890) names his parents and calls him husband of Consolata Mattia.' },
    'Consolata Mattia': { was: ['Rafaela', 'Listed as Maria’s mother, birthplace “USA”'], now: ['Consolata Mattia, daughter of Pietro', 'Born about 1831, of Paternopoli'], why: 'Named as mother in the same three acts. The tree’s duplicate entry “Consula Liberto” is probably her.' },
    'Antie Demarest': { was: ['Rachel Brower', 'Listed as John Banta’s mother (Henry Banta’s first wife)'], now: ['Antie (Ann) Demarest', 'Henry Banta’s second wife, baptised 1733'], why: 'The Banta Genealogy (1893) lists John, born 1756, among the second wife’s children. Rachel Brower’s children were all baptised 1740–1749. Rachel stays in the tree as Henry’s first wife.' },
    'Mattio Sarni': { was: ['Born 13 Jun 1876', '“Avellino, Benevento”'], now: ['Born 18 Jun 1876', 'Paternopoli, Avellino province; recorded as Mattia Sarno'], why: 'His birth act, Paternopoli no. 42 of 1876. Antenati’s own index agrees.' },
    'Maria Grazia Liberto': { was: ['Maria Liberto, born 13 Oct 1870', 'Paternopoli'], now: ['Maria Grazia Liberto, born 17 Nov 1870', 'Paternopoli, Avellino province'], why: 'Her birth act, Paternopoli no. 91 of 1870. The register has no Liberto birth on 13 October.' },
    'Salvatore Campanelli': { was: ['Two separate pages', 'One of them lists no mother'], now: ['One merged page', 'Mother: Anna Carone (1820–1902)'], why: 'Both pages describe the same man. The tree’s own register pointers support Anna Carone as his mother.' },
    'Albert Terhune Jr.': { was: ['Two separate pages', 'No wife recorded'], now: ['One merged page', 'Wife: Weyntie Becker, married about 1693'], why: 'Bergen County Genealogical Society family files give his marriage to Weyntie Becker, mother of Geertruy.' },
    'Charles Rose': { was: ['In the tree once', 'Only on the Ouimet side'], now: ['Linked on two lines', 'Also the father of Marie-Thérèse Rose'], why: 'Pedigree collapse: his descendants married each other. Link the new branch to the existing person rather than creating a copy.' },
    'Marie Patenaude': { was: ['In the tree once', 'Only on the Ouimet side'], now: ['Linked on two lines', 'Also the mother of Marie-Thérèse Rose'], why: 'Pedigree collapse: her descendants married each other. Link the new branch to the existing person rather than creating a copy.' }
  };
  var DECISION_BY_NAME = {
    'Christian Strelke': 'd18', 'Eva Strelke': 'd18', 'Gottfried Strehlke': 'd18',
    'Antie (Ann) Demarest': 'd1', 'Antie Demarest': 'd1', 'Jan Brickers': 'd8', 'Nicola Liberto': 'd2', 'Consolata Mattia': 'd2', 'Maria Grazia Liberto': 'd2',
    'Carmine Sarno': 'd3', 'Carmela Lapio': 'd3', 'Mattio Sarni': 'd3',
    'Weyntie Becker': 'd8', 'Albert Terhune Jr.': 'd8', 'Albert Albertse Terhune': 'd8', 'Geertje Dirks': 'd8',
    'Jan Brickers (Becker)': 'd8', 'Geertie Fonda': 'd8',
    'Anna Carone': 'd10', 'Salvatore Campanelli': 'd10',
    'Charles Rose': 'd13', 'Marie Patenaude': 'd13'
  };
  var CERT = {
    'Record confirmed': 'An original record was read, and it states this.',
    'Strong source': 'A reliable published genealogy or printed record states this.',
    'Probable': 'Good sources agree, but one link is inferred or a cited record has not been seen yet.'
  };

  function ord(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function relLabel(n, g) {
    var base = g === 'f' ? 'mother' : g === 'm' ? 'father' : 'parent';
    if (n <= 0) return 'Grand' + base;
    if (n === 1) return 'Great-grand' + base;
    return ord(n) + ' great-grand' + base;
  }
  function parseRoot(t) {
    t = (t || '').toLowerCase();
    var m = t.match(/(\d+)(st|nd|rd|th) great-grand/);
    if (m) return +m[1];
    if (t.indexOf('great-grand') >= 0) return 1;
    if (t.indexOf('grand') >= 0) return 0;
    return null;
  }
  function text(el, sel) { var x = el.querySelector(sel); return x ? x.textContent.trim() : ''; }
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  document.querySelectorAll('.gc, .gt-evidence').forEach(function (c) {
    c.addEventListener('click', function () { openFor(c); });
    c.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openFor(c); } });
  });

  document.querySelectorAll('.fit-head').forEach(function (h) {
    var hint = document.createElement('span');
    hint.className = 'hint';
    hint.textContent = 'Tap anyone for sources and details';
    h.querySelector('h2, h3').insertAdjacentElement('afterend', hint);
  });

  function openFor(pc) {
    var kind = pc.classList.contains('new') ? 'new' : pc.classList.contains('fixed') ? 'fixed' : pc.classList.contains('open') ? 'open' : 'known';
    var g = pc.classList.contains('m') ? 'm' : pc.classList.contains('f') ? 'f' : '';
    var name = text(pc, '.nm'), dates = pc.dataset.years ?? text(pc, '.dt'), cf = text(pc, '.cf');
    var pill = { 'new': 'New to the tree', fixed: 'Correction', open: 'Not yet found', known: 'Already in the tree' }[kind];
    var html = '';
    html += '<div class="sp-head">' + (pc.dataset.photo ? '<img class="sp-photo" src="' + pc.dataset.photo + '" alt="">' : '<svg class="sp-av2 ' + (g || 'm') + '" viewBox="0 0 40 40" aria-hidden="true"><use href="#av-' + (g === 'f' ? 'f' : 'm') + '"></use></svg>') + '<div>';
    html += '<span class="sp-pill ' + kind + '">' + esc(pc.dataset.evidence || pill) + '</span>';
    html += '<h3 class="sp-name" id="sp-name">' + esc(kind === 'open' ? (g === 'f' ? 'Mother' : 'Father') + ' not yet found' : name) + '</h3>';
    if (dates && kind !== 'open') html += '<div class="sp-dates">' + esc(dates) + '</div>';
    html += '</div></div>';

    var ch = CHANGES[name];
    if (ch) {
      html += '<div class="sp-change" role="group" aria-label="Proposed change">';
      html += '<div class="sp-was"><span class="k">In the tree now</span><span class="v">' + esc(ch.was[0]) + '</span><span class="d">' + esc(ch.was[1]) + '</span></div>';
      html += '<span class="sp-arrow" aria-hidden="true">&rarr;</span>';
      html += '<div class="sp-now"><span class="k">Proposed change</span><span class="v">' + esc(ch.now[0]) + '</span><span class="d">' + esc(ch.now[1]) + '</span></div>';
      html += '</div><p class="sp-why"><b>Why:</b> ' + esc(ch.why) + '</p>';
    }

    html += '<dl class="sp-facts">';
    if (pc.dataset.rel) html += '<dt>To Alexander</dt><dd>' + esc(pc.dataset.rel) + '</dd>';
    if (pc.dataset.familyRel) html += '<dt>Relationship</dt><dd>' + esc(pc.dataset.familyRel) + '</dd>';
    if (pc.dataset.birth) html += '<dt>Born</dt><dd>' + esc(pc.dataset.birth) + '</dd>';
    if (pc.dataset.death) html += '<dt>Died</dt><dd>' + esc(pc.dataset.death) + '</dd>';
    if (pc.dataset.child) html += '<dt>' + (g === 'f' ? 'Mother of' : g === 'm' ? 'Father of' : 'Parent of') + '</dt><dd>' + esc(pc.dataset.child) + '</dd>';
    if (cf && kind !== 'open') html += '<dt>Certainty</dt><dd>' + esc(cf) + '</dd>';
    html += '</dl>';

    var what = {
      'new': 'This person is not in the Ancestry tree yet. The research found them in the source below.',
      fixed: 'The tree has a different name or date here. The source below gives this version.',
      open: 'No source found so far names this person. The empty slot shows where the next search should start.',
      known: pc.dataset.familyRel || pc.closest('.biography') ? 'This person is shown here to explain their relationship to the subject.' : 'This person is already in the Ancestry tree. They are shown here so the new ancestors have a place to attach.'
    }[kind];
    if (cf && CERT[cf]) what += ' ' + CERT[cf];
    if (cf && !CERT[cf] && kind === 'known') what += ' Note: ' + cf + '.';
    if (!pc.dataset.evidence) html += '<div class="sp-sec"><h4>What this means</h4><p>' + esc(what) + '</p></div>';

    if (pc.dataset.life) html += '<div class="sp-sec"><h4>Life details</h4><p>' + esc(pc.dataset.life) + '</p></div>';

    var dId = pc.dataset.decision || DECISION_BY_NAME[name] || (kind === 'new' ? 'd9' : null);
    var dLi = dId ? document.getElementById(dId) : null;
    if (dLi) {
      var num = text(dLi, '.num'), b = text(dLi, '.what b');
      html += '<div class="sp-sec"><h4>Decision for the tree</h4><a class="sp-decision" href="#' + dId + '" data-close="1"><b>Decision ' + esc(num) + '.</b> ' + esc(b) + '</a></div>';
    }

    var refs = (pc.dataset.refs || '').split(' ').filter(Boolean);
    if (refs.length) {
      html += '<div class="sp-sec"><h4>Sources</h4><ol class="sp-sources">';
      refs.forEach(function (r) { var li = document.querySelector(r); if (li) {
        var number = li.hasAttribute('value') ? li.value : Array.prototype.indexOf.call(li.parentElement.children, li) + 1;
        html += '<li value="' + number + '">' + li.innerHTML + '</li>';
      } });
      html += '</ol></div>';
    }
    if (pc.dataset.caption) html += '<div class="sp-sec"><h4>About this chart</h4><p>' + esc(pc.dataset.caption) + '</p></div>';

    bodyEl.innerHTML = html;
    if (lastCard) lastCard.classList.remove('is-active');
    lastCard = pc;
    pc.classList.add('is-active');
    backdrop.hidden = false;
    sheet.hidden = false;
    sheet.scrollTop = 0;
    closeBtn.focus();
  }

  function close() {
    sheet.hidden = true;
    backdrop.hidden = true;
    if (lastCard) { lastCard.classList.remove('is-active'); lastCard.focus({ preventScroll: true }); }
  }

  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !sheet.hidden) close(); });
  bodyEl.addEventListener('click', function (ev) {
    var a = ev.target.closest('a[data-close]');
    if (a) { sheet.hidden = true; backdrop.hidden = true; if (lastCard) lastCard.classList.remove('is-active'); }
  });
})();
