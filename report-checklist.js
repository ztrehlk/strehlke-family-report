(() => {
  const key = 'strehlke-decisions';
  const boxes = document.querySelectorAll('.decisions input[type="checkbox"]');

  function read() {
    try {
      return JSON.parse(localStorage.getItem(key)) || {};
    } catch {
      return {};
    }
  }

  function refresh() {
    const saved = read();
    for (const box of boxes) box.checked = Boolean(saved[box.id]);
  }

  refresh();
  for (const box of boxes) {
    box.addEventListener('change', () => {
      const saved = read();
      saved[box.id] = box.checked;
      try {
        localStorage.setItem(key, JSON.stringify(saved));
      } catch {
        // The checkbox still works when browser storage is unavailable.
      }
    });
  }

  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) refresh();
  });
})();
