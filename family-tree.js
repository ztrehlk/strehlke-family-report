(() => {
  'use strict';

  const app = document.getElementById('tree-app');
  const byId = id => document.getElementById(id);
  const stage = byId('tree-stage');
  const viewport = byId('tree-viewport');
  const world = byId('tree-world');
  const detail = byId('tree-detail');
  const detailContent = byId('tree-detail-content');
  const branches = byId('tree-branches');
  const search = byId('tree-search');
  const query = byId('tree-query');
  const results = byId('tree-results');
  const zoomOut = app.querySelector('[data-action="out"]');
  const zoomIn = app.querySelector('[data-action="in"]');
  const fullscreen = app.querySelector('[data-action="full"]');
  const mobile = matchMedia('(max-width: 740px)');
  const svgNS = 'http://www.w3.org/2000/svg';
  const card = { width: 124, height: 122, column: 146, row: 156 };
  const limits = { min: 0.16, max: 2.5 };
  const roles = ['father', 'mother'];
  const grades = {
    record: 'Stated in a record',
    published: 'Supported by published research',
    tree: 'Stated in the family tree',
    family: 'Stated in the family tree',
    probable: 'Probable',
    uncertain: 'Uncertain',
    private: 'Private connection'
  };

  let data, graph, activeBranch, selected, activeNode;
  let people = new Map();
  const memberBranches = new Map();
  const childrenOf = new Map();
  const parentRoles = new Map();
  const spousesOf = new Map();
  const camera = { x: 0, y: 0, scale: 1 };
  let area = { width: 0, height: 0 };
  let paintFrame = 0;
  let framing = null;

  function el(tag, className, content) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (content) item.textContent = content;
    return item;
  }

  function svg(tag, attrs = {}) {
    const item = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attrs)) item.setAttribute(key, value);
    return item;
  }

  function avatar(person, large = false) {
    const item = el('span', large ? 'tree-avatar' : 'tree-avatar av');
    const silhouette = svg('svg', { viewBox: '0 0 40 40', 'aria-hidden': 'true' });
    const role = parentRoles.get(person.id);
    if (role) silhouette.append(svg('use', { href: role === 'mother' ? '#av-f' : '#av-m' }));
    else silhouette.append(svg('circle', { cx: 20, cy: 16, r: 7, fill: 'currentColor' }),
      svg('path', { d: 'M5 40v-2a15 15 0 0 1 30 0v2z', fill: 'currentColor' }));
    item.append(silhouette);
    if (person.portrait) {
      const img = el('img');
      img.alt = large ? 'Portrait of ' + person.name : '';
      img.decoding = 'async';
      img.draggable = false;
      if (person.portrait.crop) {
        const { width, left, top } = person.portrait.crop;
        img.style.cssText = 'width:' + width + '%;height:auto;left:' + left + '%;top:' + top + '%';
      }
      img.addEventListener('error', () => img.remove(), { once: true });
      img.src = person.portrait.file;
      item.append(img);
    }
    return item;
  }

  function branchIndex(branch, id) {
    const memberships = memberBranches.get(id) || [];
    if (memberships.includes(branch)) return;
    memberships.push(branch);
    memberBranches.set(id, memberships);
    for (const link of Object.values(people.get(id).parents || {})) branchIndex(branch, link.id);
  }

  function prepare() {
    people = new Map(data.people.map(person => [person.id, person]));
    memberBranches.clear();
    childrenOf.clear();
    parentRoles.clear();
    spousesOf.clear();
    for (const [first, second] of data.spouses || []) {
      for (const [id, partner] of [[first, second], [second, first]]) {
        const spouses = spousesOf.get(id) || [];
        spouses.push(partner);
        spousesOf.set(id, spouses);
      }
    }
    for (const branch of data.branches) branchIndex(branch, branch.root);
    for (const person of data.people) {
      for (const [role, link] of Object.entries(person.parents || {})) {
        const children = childrenOf.get(link.id) || [];
        children.push({ id: person.id, evidence: link.evidence, source: link.source });
        childrenOf.set(link.id, children);
        parentRoles.set(link.id, role);
      }
    }
    const views = [{ id: '', label: 'All branches' }, ...data.branches];
    branches.replaceChildren(...views.map(branch => {
      const control = el('button', '', branch.label);
      control.type = 'button';
      control.dataset.branch = branch.id;
      if (branch.color) control.style.setProperty('--branch', branch.color);
      control.addEventListener('click', () => navigate(branch, null));
      return control;
    }));
  }

  function layout(branch) {
    const generations = [];
    function build(id, depth, child, role) {
      const person = people.get(id);
      const family = branch || memberBranches.get(id)?.[0];
      const node = { person, depth, child, role, family, x: 0, y: 0, parents: [] };
      (generations[depth] ??= []).push(node);
      for (const parentRole of roles) {
        const link = person.parents?.[parentRole];
        if (link) node.parents.push(build(link.id, depth + 1, node, parentRole));
      }
      return node;
    }

    const root = build(branch ? branch.root : data.root, 0);
    const present = branch ? [root.person.id] : data.presentGeneration || [data.root];
    const homeIndex = present.indexOf(root.person.id);
    const row = present.flatMap((id, index) => {
      const spouses = branch ? [] : spousesOf.get(id) || [];
      return index < homeIndex ? [...spouses, id] : [id, ...spouses];
    });
    const rootIndex = row.indexOf(root.person.id);
    // Give siblings their own cards while sharing the focal person's ancestry.
    generations[0] = row.map((id, index) => {
      const x = (index - rootIndex) * card.column;
      if (id === root.person.id) {
        root.x = x;
        return root;
      }
      return { person: people.get(id), depth: 0, x, y: 0, parents: present.includes(id) ? root.parents : [] };
    });
    const groupSpacing = card.column + 14;
    for (const generation of generations) {
      // Center parents over their child. Pack overlapping families together within the row.
      const groups = [];
      for (const node of generation) {
        if (!node.parents.length || (node.depth === 0 && node !== root)) continue;
        const width = (node.parents.length - 1) * card.column;
        const group = { start: node.x - width / 2, width, families: [node.parents] };
        while (groups.length && groups.at(-1).start + groups.at(-1).width + groupSpacing > group.start) {
          const previous = groups.pop();
          const distance = previous.width + groupSpacing;
          const leftCount = previous.families.length, rightCount = group.families.length;
          group.start = (previous.start * leftCount + (group.start - distance) * rightCount) / (leftCount + rightCount);
          group.width += distance;
          group.families.unshift(...previous.families);
        }
        groups.push(group);
      }
      for (const group of groups) {
        let x = group.start;
        for (const family of group.families) {
          family.forEach((parent, index) => { parent.x = x + index * card.column; });
          x += (family.length - 1) * card.column + groupSpacing;
        }
      }
    }

    const nodes = generations.flat();
    const minX = Math.min(...nodes.map(node => node.x));
    const maxX = Math.max(...nodes.map(node => node.x));
    const depth = generations.length - 1;
    for (const node of nodes) {
      node.x -= minX;
      node.y = (depth - node.depth) * card.row;
    }
    return {
      root, nodes, generations,
      width: maxX - minX + card.width,
      height: depth * card.row + card.height
    };
  }

  function draw(branch) {
    graph = layout(branch);
    const unique = new Set(graph.nodes.map(node => node.person.id));
    const visible = [...unique].filter(id => !people.get(id).private).length;
    byId('tree-count').textContent = visible + ' people · ' + graph.generations.length + ' generations';
    const edges = svg('svg', {
      class: 'tree-edges', width: graph.width, height: graph.height, 'aria-hidden': 'true'
    });
    const layer = document.createDocumentFragment();
    layer.append(edges);
    const row = graph.generations[0];
    const present = row.filter(node => node.parents.length);
    if (present.length > 1) {
      const jointY = graph.root.y - 9;
      const middle = node => node.x + card.width / 2;
      edges.append(svg('path', { class: 'tree-edge', d: 'M' + middle(present[0]) + ' ' + jointY + 'H' + middle(present.at(-1)) }));
      for (const node of present) {
        if (node === graph.root) continue;
        node.stem = svg('path', { class: 'tree-edge', d: 'M' + middle(node) + ' ' + jointY + 'V' + node.y });
        edges.append(node.stem);
      }
    }
    for (const [first, second] of data.spouses || []) {
      const couple = row.filter(node => node.person.id === first || node.person.id === second);
      if (couple.length !== 2) continue;
      const [left, right] = couple;
      const y = left.y + card.height / 2;
      edges.append(svg('path', { class: 'tree-marriage', d: 'M' + (left.x + card.width) + ' ' + y + 'H' + right.x }));
    }
    for (const node of graph.nodes) {
      const { person, x, y } = node;
      const color = node.family?.color;
      if (node.child) {
        const fromX = node.child.x + card.width / 2;
        const fromY = node.child.y;
        const toX = x + card.width / 2;
        const toY = y + card.height;
        const bend = (fromY + toY) / 2;
        const siblings = node.child.parents;
        const junction = (siblings[0].x + siblings.at(-1).x + card.width) / 2;
        const stem = fromX === junction ? 'V' + bend :
          'C' + fromX + ' ' + (fromY - 10) + ' ' + junction + ' ' + (bend + 8) + ' ' + junction + ' ' + bend;
        const fromChild = 'M' + fromX + ' ' + fromY + stem;
        if (siblings.length === 2 && node === siblings[0]) {
          const shared = svg('path', { class: 'tree-edge', d: fromChild });
          if (node.child.family) shared.style.setProperty('--branch', node.child.family.color);
          node.child.stem = shared;
          edges.append(shared);
        }
        const start = siblings.length === 2 ? 'M' + junction + ' ' + bend : fromChild;
        const path = svg('path', {
          class: 'tree-edge', 'data-parent': node.role,
          d: start + 'H' + toX + 'V' + toY
        });
        if (color) path.style.setProperty('--branch', color);
        node.edge = path;
        edges.append(path);
        const grade = node.child.person.parents[node.role].evidence;
        if (grade === 'probable' || grade === 'uncertain') {
          const marker = svg('path', {
            class: 'tree-uncertain',
            d: 'M' + toX + ' ' + (toY + 4) + 'l4 4-4 4-4-4Z'
          });
          if (color) marker.style.setProperty('--branch', color);
          edges.append(marker);
        }
      }
      const button = el('button', 'gc tree-node');
      if (node === graph.root) button.classList.add('root');
      if (person.private) button.classList.add('is-private');
      else if (parentRoles.has(person.id)) button.classList.add(parentRoles.get(person.id) === 'mother' ? 'f' : 'm');
      button.type = 'button';
      button.tabIndex = -1;
      button.dataset.person = person.id;
      button.setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-controls', detail.id);
      button.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + card.width + 'px;height:' + card.height + 'px';
      button.append(avatar(person), el('span', 'nm', person.name));
      const sub = person.years || (person.private ? 'Private' : '');
      if (sub) button.append(el('span', 'dt', sub));
      button.addEventListener('click', event => {
        if (event.detail && performance.now() < ignoreClicksUntil) return;
        navigate(activeBranch, person.id, { node, preserve: true });
      });
      button.addEventListener('focus', () => {
        setTabStop(node);
        if (button.matches(':focus-visible') && !inView(node)) reveal(node);
      });
      node.button = button;
      layer.append(button);
    }
    world.style.width = graph.width + 'px';
    world.style.height = graph.height + 'px';
    world.replaceChildren(layer);
    activeNode = null;
    setTabStop(graph.root);
  }

  function setTabStop(node) {
    if (activeNode) activeNode.button.tabIndex = -1;
    activeNode = node;
    node.button.tabIndex = 0;
  }

  function findNode(id) {
    return graph.nodes.find(node => node.person.id === id);
  }

  function highlight(current) {
    for (const node of graph.nodes) {
      node.button.setAttribute('aria-pressed', String(node.person.id === current?.person.id));
      node.edge?.classList.toggle('is-related', Boolean(current && (node === current || node.child === current)));
      node.stem?.classList.toggle('is-related', Boolean(current && (node === current || node === current.child)));
    }
    if (current) setTabStop(current);
  }

  function constrain(value, viewportSize, extent, margin) {
    if (extent + 2 * margin < viewportSize) return (viewportSize - extent) / 2;
    return Math.min(margin, Math.max(viewportSize - extent - margin, value));
  }

  function paint() {
    if (!graph || !area.width || !area.height || paintFrame) return;
    paintFrame = requestAnimationFrame(() => {
      paintFrame = 0;
      world.style.transform = 'translate3d(' + camera.x + 'px,' + camera.y + 'px,0) scale(' + camera.scale + ')';
      const percent = Math.round(camera.scale * 100) + '%';
      const output = byId('tree-zoom');
      if (output.value !== percent) output.value = percent;
      zoomOut.disabled = camera.scale <= minimumScale();
      zoomIn.disabled = camera.scale >= limits.max;
    });
  }

  function move(x, y) {
    camera.x = constrain(x, area.width, graph.width * camera.scale, Math.min(115, area.width * .28));
    camera.y = constrain(y, area.height, graph.height * camera.scale, Math.min(88, area.height * .29));
    paint();
  }

  function measure(preserve = true) {
    const next = { width: viewport.clientWidth, height: viewport.clientHeight };
    const dx = (next.width - area.width) / 2, dy = (next.height - area.height) / 2;
    area = next;
    if (preserve && graph && (dx || dy)) {
      if (framing === 'overview') overview();
      else if (framing === 'fit') fit();
      else move(camera.x + dx, camera.y + dy);
    }
  }

  function setScale(value, x = area.width / 2, y = area.height / 2, oldX = x, oldY = y) {
    framing = null;
    const next = Math.min(limits.max, Math.max(minimumScale(), value));
    const ratio = next / camera.scale;
    camera.scale = next;
    move(x - (oldX - camera.x) * ratio, y - (oldY - camera.y) * ratio);
  }

  function fitScale(width, height) {
    return Math.min(1.25,
      (area.width - Math.min(100, area.width * .14)) / width,
      (area.height - Math.min(80, area.height * .19)) / height);
  }

  function minimumScale() {
    return Math.min(limits.min, fitScale(graph.width, graph.height));
  }

  function frame(left, top, width, height) {
    camera.scale = fitScale(width, height);
    move(area.width / 2 - (left + width / 2) * camera.scale,
      area.height / 2 - (top + height / 2) * camera.scale);
  }

  function fit() {
    framing = 'fit';
    frame(0, 0, graph.width, graph.height);
  }

  function inView(node) {
    const x = camera.x + node.x * camera.scale;
    const y = camera.y + node.y * camera.scale;
    const left = 8, top = 9;
    return x >= left && y >= top && x + card.width * camera.scale <= area.width - left
      && y + card.height * camera.scale <= area.height - 12;
  }

  function reveal(node, vertical = .5) {
    framing = null;
    const readable = mobile.matches ? .8 : .92;
    camera.scale = Math.max(readable, camera.scale);
    move(area.width / 2 - (node.x + card.width / 2) * camera.scale,
      area.height * vertical - (node.y + card.height / 2) * camera.scale);
  }

  function overview() {
    if (activeBranch || mobile.matches) {
      camera.scale = mobile.matches ? .82 : 1;
      reveal(graph.root, mobile.matches ? .71 : .77);
    } else {
      const recent = graph.generations.slice(0, 4).flat();
      const left = Math.min(...recent.map(node => node.x));
      const top = Math.min(...recent.map(node => node.y));
      const width = Math.max(...recent.map(node => node.x)) - left + card.width;
      frame(left, top, width, graph.height - top);
      if (camera.scale < .49) {
        reveal(graph.root, .71);
      }
    }
    framing = 'overview';
  }

  function sourceLink(key, className, label) {
    const source = data.sources[key];
    const link = el('a', className, label || source.title);
    link.href = source.url;
    if (label) link.setAttribute('aria-label', label + ' · ' + source.title);
    return link;
  }

  function detailSection(title) {
    const section = el('section', 'tree-detail-section');
    section.append(el('h3', '', title));
    return section;
  }

  function relativeList(title, list) {
    const section = detailSection(title);
    const items = el('ul', 'tree-relatives');
    for (const link of list) {
      const row = el('li');
      const button = el('button', 'tree-relative');
      button.type = 'button';
      button.append(el('span', '', people.get(link.id).name), el('small', '',
        (link.role ? link.role + ' · ' : '') + grades[link.evidence]));
      button.addEventListener('click', () => navigate(activeBranch, link.id));
      row.append(button);
      if (link.source) {
        const label = link.evidence === 'tree' ? 'Research' : 'Source';
        row.append(sourceLink(link.source, 'tree-relative-source', label));
      }
      items.append(row);
    }
    section.append(items);
    return section;
  }

  function showDetails(node) {
    const person = node.person;
    const intro = el('div', 'tree-person-intro');
    intro.append(el('p', 'eyebrow', node.family?.label || 'Family tree'), avatar(person, true));
    const heading = el('h2', '', person.name);
    heading.id = 'tree-person-heading';
    heading.tabIndex = -1;
    intro.append(heading);
    const meta = [person.years, person.place].filter(Boolean).join(' · ');
    if (meta) intro.append(el('p', 'tree-person-meta', meta));
    if (person.note || person.private) {
      intro.append(el('p', 'tree-person-note', person.note || 'Living generations appear with family roles to protect their privacy.'));
    }
    if (person.portrait) intro.append(el('p', 'tree-photo-credit', person.portrait.credit));
    detailContent.replaceChildren(intro);
    detail.style.setProperty('--branch', node.family?.color || '#1d3a66');

    if (!activeBranch && node.family) {
      const open = el('button', 'tree-open-branch', 'Explore this branch →');
      open.type = 'button';
      open.addEventListener('click', () => navigate(node.family, person.id));
      detailContent.append(open);
    }
    const parents = roles.filter(role => person.parents?.[role]).map(role => ({
      ...person.parents[role], role: role === 'father' ? 'Father' : 'Mother'
    }));
    if (parents.length) detailContent.append(relativeList('Parents', parents));
    const spouses = spousesOf.get(person.id);
    if (spouses?.length) detailContent.append(relativeList('Spouse', spouses.map(id => ({ id, evidence: 'family' }))));
    const present = data.presentGeneration || [];
    if (present.length > 1 && present.includes(person.id)) {
      const siblings = present.filter(id => id !== person.id).map(id => ({ id, evidence: 'family' }));
      detailContent.append(relativeList('Siblings', siblings));
    }
    const children = childrenOf.get(person.id);
    if (children?.length) detailContent.append(relativeList('Children in this tree', children));
    if (person.sources?.length) {
      const section = detailSection('Related research');
      const list = el('ul', 'tree-sources');
      for (const key of person.sources) {
        const item = el('li');
        item.append(sourceLink(key));
        list.append(item);
      }
      section.append(list);
      detailContent.append(section);
    }
    if (!detail.open) detail.showModal();
    detail.scrollTop = 0;
    heading.focus({ preventScroll: true });
  }

  function dismiss() {
    if (selected) navigate(activeBranch, null, { preserve: true });
  }

  function navigate(requestedBranch, id, options = {}) {
    let branch = requestedBranch?.id ? requestedBranch : null;
    let changed = !graph || branch !== activeBranch;
    if (changed) {
      activeBranch = branch;
      draw(branch);
    }
    let node = id ? options.node || findNode(id) : null;
    if (id && !node) {
      branch = memberBranches.get(id)?.[0] || null;
      if (branch !== activeBranch) {
        changed = true;
        activeBranch = branch;
        draw(branch);
        node = findNode(id);
      } else if (branch) {
        changed = true;
        activeBranch = null;
        draw(null);
        node = findNode(id);
      }
    }
    const previous = selected;
    selected = node?.person || null;
    if (node) showDetails(node);
    else if (detail.open) {
      const returnTo = activeNode.button;
      detail.addEventListener('close', () => {
        if (!detail.open) returnTo.focus({ preventScroll: true });
      }, { once: true });
      detail.close();
    }
    measure(!changed);
    highlight(node);
    if (node && (changed || options.resetZoom)) camera.scale = mobile.matches ? .84 : 1;
    if (node && (!options.preserve || changed || !inView(node))) reveal(node);
    else if (!node && (!options.preserve || changed)) overview();

    for (const control of branches.children) {
      control.setAttribute('aria-pressed', String(control.dataset.branch === (activeBranch?.id || '')));
    }
    if (!options.fromURL) {
      const hash = new URLSearchParams();
      if (activeBranch) hash.set('branch', activeBranch.id);
      if (selected) hash.set('person', selected.id);
      const fragment = hash.size ? '#' + hash.toString() : '';
      if (fragment !== location.hash) history.pushState(null, '', fragment || (location.pathname + location.search));
    }
    const announcement = byId('tree-announcement');
    if (selected && selected !== previous) announcement.textContent = selected.name + ' selected';
    else if (!selected && changed) announcement.textContent = (activeBranch?.label || 'All branches') + ' shown';
  }

  function fromURL() {
    if (!data) return;
    const hash = new URLSearchParams(location.hash.slice(1));
    const branch = data.branches.find(item => item.id === hash.get('branch'));
    const id = hash.get('person');
    navigate(branch, people.has(id) ? id : null, { fromURL: true });
  }

  window.addEventListener('hashchange', fromURL);
  byId('tree-close').addEventListener('click', dismiss);
  detail.addEventListener('cancel', event => {
    event.preventDefault();
    dismiss();
  });
  detail.addEventListener('click', event => {
    if (event.target !== detail || event.detail === 0) return;
    const { left, right, top, bottom } = detail.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dismiss();
  });
  new ResizeObserver(() => {
    if (graph) measure();
  }).observe(viewport);
  const nav = document.querySelector('.family-nav');
  new ResizeObserver(() => {
    app.style.setProperty('--tree-nav-height', nav.offsetHeight + 'px');
  }).observe(nav);

  const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').toLowerCase().trim();
  let matches = [];
  let matchIndex = -1;

  function markResult(index) {
    matchIndex = index;
    for (const [i, row] of [...results.children].entries()) row.setAttribute('aria-selected', String(i === index));
    if (index < 0) {
      query.removeAttribute('aria-activedescendant');
    } else {
      const row = results.children[index];
      query.setAttribute('aria-activedescendant', row.id);
      row.scrollIntoView({ block: 'nearest' });
    }
  }

  function hideResults() {
    results.hidden = true;
    query.setAttribute('aria-expanded', 'false');
    query.removeAttribute('aria-activedescendant');
  }

  function searchForPeople() {
    const term = normalize(query.value);
    if (!term) {
      byId('tree-search-status').textContent = '';
      hideResults();
      return;
    }
    const words = term.split(' ');
    const all = data.people.filter(person => !person.private && words.every(word => normalize(person.name).includes(word)));
    all.sort((a, b) => Number(normalize(b.name).startsWith(term)) - Number(normalize(a.name).startsWith(term))
      || a.name.localeCompare(b.name));
    matches = all.slice(0, 12);
    results.replaceChildren(...matches.map((person, index) => {
      const row = el('li', '', person.name);
      row.id = 'tree-result-' + index;
      row.setAttribute('role', 'option');
      const label = [person.years, memberBranches.get(person.id)?.[0].label].filter(Boolean).join(' · ');
      if (label) row.append(el('small', '', label));
      row.addEventListener('pointermove', event => {
        if (event.pointerType === 'mouse' && matchIndex !== index) markResult(index);
      });
      row.addEventListener('mousedown', event => event.preventDefault());
      row.addEventListener('click', () => chooseResult(index));
      return row;
    }));
    if (!matches.length) {
      const empty = el('li', '', 'No matching people');
      empty.setAttribute('role', 'presentation');
      results.append(empty);
    }
    byId('tree-search-status').textContent = !all.length ? 'No matching people'
      : all.length > matches.length ? 'Showing ' + matches.length + ' of ' + all.length + ' matching people'
        : all.length + (all.length === 1 ? ' matching person' : ' matching people');
    results.hidden = false;
    query.setAttribute('aria-expanded', 'true');
    markResult(-1);
  }

  function chooseResult(index) {
    const person = matches[index];
    if (!person) return;
    query.value = '';
    hideResults();
    byId('tree-search-status').textContent = '';
    navigate(activeBranch, person.id, { resetZoom: true });
  }

  query.addEventListener('input', searchForPeople);
  query.addEventListener('focus', searchForPeople);
  search.addEventListener('focusout', event => {
    if (!search.contains(event.relatedTarget)) hideResults();
  });
  query.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !results.hidden) {
      event.preventDefault();
      event.stopPropagation();
      hideResults();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (results.hidden) searchForPeople();
      if (!matches.length || results.hidden) return;
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const index = matchIndex === -1 && step === -1 ? matches.length - 1 : (matchIndex + step + matches.length) % matches.length;
      markResult(index);
    } else if (event.key === 'Enter' && !results.hidden && matches.length) {
      event.preventDefault();
      chooseResult(Math.max(0, matchIndex));
    }
  });

  function point(event) {
    const bounds = viewport.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  }

  const pointers = new Map();
  let dragOrigin, isDragging = false, pinch, ignoreClicksUntil = 0;

  function getPinch() {
    const [a, b] = pointers.values();
    return {
      x: (a.x + b.x) / 2, y: (a.y + b.y) / 2,
      distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y))
    };
  }

  function capturePointers() {
    for (const id of pointers.keys()) {
      if (!viewport.hasPointerCapture(id)) viewport.setPointerCapture(id);
    }
    viewport.classList.add('is-dragging');
    isDragging = true;
  }

  viewport.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !graph || pointers.size >= 2) return;
    ignoreClicksUntil = 0;
    const local = point(event);
    pointers.set(event.pointerId, local);
    if (pointers.size === 2) {
      pinch = getPinch();
      capturePointers();
    } else {
      dragOrigin = local;
    }
  });
  window.addEventListener('pointermove', event => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const current = point(event);
    pointers.set(event.pointerId, current);
    if (pointers.size === 2) {
      const next = getPinch();
      setScale(camera.scale * next.distance / pinch.distance, next.x, next.y, pinch.x, pinch.y);
      pinch = next;
    } else if (isDragging) {
      framing = null;
      move(camera.x + current.x - previous.x, camera.y + current.y - previous.y);
    } else if (Math.hypot(current.x - dragOrigin.x, current.y - dragOrigin.y) > 5) {
      capturePointers();
      framing = null;
      move(camera.x + current.x - dragOrigin.x, camera.y + current.y - dragOrigin.y);
    }
  });

  function endPointer(event) {
    if (!pointers.delete(event.pointerId)) return;
    if (isDragging) ignoreClicksUntil = performance.now() + 350;
    if (!pointers.size) {
      isDragging = false;
      viewport.classList.remove('is-dragging');
    }
    pinch = null;
  }

  window.addEventListener('pointerup', endPointer);
  window.addEventListener('pointercancel', endPointer);
  viewport.addEventListener('lostpointercapture', endPointer);
  window.addEventListener('blur', () => {
    pointers.clear();
    isDragging = false;
    pinch = null;
    viewport.classList.remove('is-dragging');
  });
  viewport.addEventListener('wheel', event => {
    if (!graph) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? area.height : 1;
    if (event.ctrlKey || event.metaKey) {
      const { x, y } = point(event);
      const delta = Math.max(-380, Math.min(380, event.deltaY * unit));
      setScale(camera.scale * Math.exp(-delta * .0025), x, y);
    } else {
      framing = null;
      const dx = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
      const dy = event.shiftKey && !event.deltaX ? 0 : event.deltaY;
      move(camera.x - dx * unit, camera.y - dy * unit);
    }
  }, { passive: false });
  viewport.addEventListener('dblclick', event => {
    if (event.target.closest('button') || performance.now() < ignoreClicksUntil) return;
    const { x, y } = point(event);
    setScale(camera.scale * 1.35, x, y);
  });

  viewport.addEventListener('keydown', event => {
    if (!graph || event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    const arrows = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
    if (arrows.includes(key)) {
      const node = event.target === activeNode?.button ? activeNode : null;
      if (node) {
        const generation = graph.generations[node.depth];
        const index = generation.indexOf(node);
        const next = key === 'ArrowDown' ? node.child : key === 'ArrowUp' ? node.parents[0]
          : generation[index + (key === 'ArrowLeft' ? -1 : 1)];
        next?.button.focus({ preventScroll: true });
      } else {
        framing = null;
        const step = event.shiftKey ? 150 : 55;
        const dx = key === 'ArrowLeft' ? step : key === 'ArrowRight' ? -step : 0;
        const dy = key === 'ArrowUp' ? step : key === 'ArrowDown' ? -step : 0;
        move(camera.x + dx, camera.y + dy);
      }
    } else if (key === '+' || key === '=') setScale(camera.scale * 1.25);
    else if (key === '-') setScale(camera.scale / 1.25);
    else if (key === '0') fit();
    else return;
    event.preventDefault();
  });
  zoomIn.addEventListener('click', () => setScale(camera.scale * 1.25));
  zoomOut.addEventListener('click', () => setScale(camera.scale / 1.25));
  app.querySelector('[data-action="fit"]').addEventListener('click', fit);

  if (document.fullscreenEnabled && app.requestFullscreen) {
    fullscreen.hidden = false;
    fullscreen.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement === app) await document.exitFullscreen();
        else await app.requestFullscreen();
      } catch {
        byId('tree-announcement').textContent = 'Fullscreen is unavailable in this browser view.';
      }
    });
    document.addEventListener('fullscreenchange', () => {
      const label = document.fullscreenElement === app ? 'Exit fullscreen' : 'Enter fullscreen';
      fullscreen.setAttribute('aria-label', label);
      fullscreen.title = label;
    });
  }

  async function load() {
    const message = byId('tree-message');
    const text = byId('tree-message-text');
    const retry = byId('tree-retry');
    text.textContent = 'Loading the family tree…';
    message.hidden = false;
    retry.hidden = true;
    try {
      const response = await fetch(app.dataset.treeSource);
      if (!response.ok) throw new Error('Request failed');
      data = await response.json();
      if (data.version !== 1 || !Array.isArray(data.people)) throw new Error('Unsupported tree data');
      prepare();
      stage.hidden = branches.hidden = search.hidden = false;
      message.hidden = true;
      fromURL();
    } catch {
      data = graph = null;
      if (detail.open) detail.close();
      stage.hidden = branches.hidden = search.hidden = true;
      message.hidden = false;
      text.textContent = 'The family tree couldn’t load. Please try again.';
      retry.hidden = false;
    }
  }

  byId('tree-retry').addEventListener('click', load);
  load();
})();
