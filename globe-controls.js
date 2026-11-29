// Keep the map readable without discarding the underlying connections.
document.querySelectorAll('[data-map-filter]').forEach(input => {
  const map = input.closest('figure');
  const layers = map.querySelectorAll(`[data-map-group="${input.dataset.mapFilter}"]`);
  if (!layers.length) return;
  const update = () => { layers.forEach(layer => { layer.style.display = input.checked ? '' : 'none'; }); };
  input.addEventListener('change', update);
  update();
});
