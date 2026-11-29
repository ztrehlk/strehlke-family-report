document.querySelectorAll('.gt[data-links]').forEach((chart) => {
  const links = JSON.parse(chart.dataset.links).map((ids) =>
    ids.map((id) => chart.querySelector(`[data-person="${id}"]`)),
  );
  const identityLinks = JSON.parse(chart.dataset.identityLinks || '[]').map((ids) =>
    ids.map((id) => chart.querySelector(`[data-person="${id}"]`)),
  );
  const path = chart.querySelector('.gt-lines path');
  const identityPath = chart.querySelector('.gt-lines .inferred');

  function draw() {
    const box = chart.getBoundingClientRect();
    function position(card) {
      const rect = card.getBoundingClientRect();
      const left = rect.left - box.left;
      return { x: left + rect.width / 2, left, right: left + rect.width, top: rect.top - box.top, bottom: rect.bottom - box.top };
    }

    const segments = links.map((link) => {
      const [first, second, ...children] = link.map(position);
      if (children.length) {
        const bottom = Math.max(first.bottom, second.bottom);
        const top = Math.min(...children.map((child) => child.top));
        const branchPosition = identityLinks.length && children.length > 1 ? 0.72 : 0.5;
        const y = bottom + (top - bottom) * branchPosition;
        const middle = (first.x + second.x) / 2;
        const parents = `M${first.x} ${first.bottom}V${y}H${second.x}V${second.bottom}`;
        const left = Math.min(middle, ...children.map((child) => child.x));
        const right = Math.max(middle, ...children.map((child) => child.x));
        const drops = children.map((child) => `M${child.x} ${y}V${child.top}`);
        return [parents, `M${left} ${y}H${right}`, ...drops].join(' ');
      }
      const y = (first.bottom + second.top) / 2;
      return `M${first.x} ${first.bottom}V${y}H${second.x}V${second.top}`;
    });
    path.setAttribute('d', segments.join(' '));
    if (identityPath) {
      identityPath.setAttribute('d', identityLinks.map(([first, second]) => {
        const a = position(first);
        const b = position(second);
        const y = (Math.max(a.top, b.top) + Math.min(a.bottom, b.bottom)) / 2;
        return `M${a.right} ${y}H${b.left}`;
      }).join(' '));
    }
  }

  draw();
  const scroller = chart.closest('[data-center-chart]');
  if (scroller) scroller.scrollLeft = (scroller.scrollWidth - scroller.clientWidth) / 2;
  new ResizeObserver(draw).observe(chart);
  document.fonts.ready.then(draw);
});
