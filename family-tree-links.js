document.querySelectorAll('.gt[data-links]').forEach((chart) => {
  function readLinks(serialized) {
    return JSON.parse(serialized || '[]').map((ids) =>
      ids.map((id) => chart.querySelector(`[data-person="${id}"]`)),
    );
  }

  const links = readLinks(chart.dataset.links);
  const levels = JSON.parse(chart.dataset.linkLevels || '[]');
  const identityLinks = readLinks(chart.dataset.identityLinks);
  const reportedLinks = readLinks(chart.dataset.reportedLinks);
  const continuationLinks = readLinks(chart.dataset.continuationLinks);
  const partners = readLinks(chart.dataset.partnerLinks);
  const path = chart.querySelector('.gt-lines path');
  const identityPath = chart.querySelector('.gt-lines .inferred:not([data-reported-path])');
  const reportedPath = chart.querySelector('[data-reported-path]');
  const continuationPath = chart.querySelector('.gt-lines .continuation');
  const scroller = chart.closest('[data-center-chart]');
  const hint = scroller?.previousElementSibling;

  function draw() {
    const box = chart.getBoundingClientRect();
    function position(card) {
      const rect = card.getBoundingClientRect();
      const left = rect.left - box.left;
      return { x: left + rect.width / 2, left, right: left + rect.width, top: rect.top - box.top, bottom: rect.bottom - box.top };
    }

    function familyLine(link, level, separateEntry = false) {
      const [first, second, ...children] = link.map(position);
      if (children.length) {
        const bottom = Math.max(first.bottom, second.bottom);
        const top = Math.min(...children.map((child) => child.top));
        const branchPosition = level ?? (identityLinks.length && children.length > 1 ? 0.72 : 0.5);
        const y = bottom + (top - bottom) * branchPosition;
        const middle = (first.x + second.x) / 2;
        const parents = `M${first.x} ${first.bottom}V${y}H${second.x}V${second.bottom}`;
        const left = Math.min(middle, ...children.map((child) => child.x));
        const right = Math.max(middle, ...children.map((child) => child.x));
        const drops = children.map((child) => `M${child.x} ${y}V${child.top}`);
        return [parents, `M${left} ${y}H${right}`, ...drops].join(' ');
      }
      const y = first.bottom + (second.top - first.bottom) * (level ?? 0.5);
      // Keep a possible second parent’s line clear of a documented parent’s line.
      const offset = separateEntry ? Math.sign(first.x - second.x) * (second.right - second.left) / 4 : 0;
      return `M${first.x} ${first.bottom}V${y}H${second.x + offset}V${second.top}`;
    }

    function peerLine([first, second]) {
      const a = position(first);
      const b = position(second);
      const y = (Math.max(a.top, b.top) + Math.min(a.bottom, b.bottom)) / 2;
      return `M${a.right} ${y}H${b.left}`;
    }

    const segments = links.map((link, index) => familyLine(link, levels[index])).concat(partners.map(peerLine));
    path.setAttribute('d', segments.join(' '));
    if (identityPath) identityPath.setAttribute('d', identityLinks.map(peerLine).join(' '));
    if (reportedPath) reportedPath.setAttribute('d', reportedLinks.map((link) => {
      const sharedChild = link.length === 2 && links.some(([parent, child, ...rest]) =>
        !rest.length && parent !== link[0] && child === link[1]);
      return familyLine(link, 0.72, sharedChild);
    }).join(' '));
    if (continuationPath) continuationPath.setAttribute('d', continuationLinks.map((link) => familyLine(link)).join(' '));
    if (hint?.hasAttribute('data-scroll-hint')) hint.hidden = scroller.scrollWidth <= scroller.clientWidth;
  }

  draw();
  if (scroller) scroller.scrollLeft = (scroller.scrollWidth - scroller.clientWidth) / 2;
  const observer = new ResizeObserver(draw);
  observer.observe(chart);
  if (hint?.hasAttribute('data-scroll-hint')) observer.observe(scroller);
  document.fonts.ready.then(draw);
});
