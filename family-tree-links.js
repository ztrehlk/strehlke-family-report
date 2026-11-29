document.querySelectorAll('.gt[data-links]').forEach((chart) => {
  const links = JSON.parse(chart.dataset.links).map((ids) =>
    ids.map((id) => chart.querySelector(`[data-person="${id}"]`)),
  );
  const path = chart.querySelector('.gt-lines path');

  function draw() {
    const box = chart.getBoundingClientRect();
    function position(card) {
      const rect = card.getBoundingClientRect();
      return { x: rect.left - box.left + rect.width / 2, top: rect.top - box.top, bottom: rect.bottom - box.top };
    }

    const segments = links.map((link) => {
      const [first, second, child] = link.map(position);
      if (child) {
        const bottom = Math.max(first.bottom, second.bottom);
        const y = (bottom + child.top) / 2;
        const middle = (first.x + second.x) / 2;
        return `M${first.x} ${first.bottom}V${y}H${second.x}V${second.bottom} M${middle} ${y}H${child.x}V${child.top}`;
      }
      const y = (first.bottom + second.top) / 2;
      return `M${first.x} ${first.bottom}V${y}H${second.x}V${second.top}`;
    });
    path.setAttribute('d', segments.join(' '));
  }

  draw();
  new ResizeObserver(draw).observe(chart);
  document.fonts.ready.then(draw);
});
