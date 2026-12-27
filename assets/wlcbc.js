(() => {
  const controls = document.querySelector('.wl-controls');
  if (!controls) return;
  const figure = controls.closest('.hero-art') || controls.parentElement;
  const captions = figure.querySelectorAll('[data-wl-caption]');
  const labels = figure.querySelectorAll('[data-wl-weight]');
  // The weights are 1 / (1 + v) for v = 1/4, 1, and 4.
  site.choices(controls, (_, button) => {
    const { wlLevel, weight } = button.dataset;
    for (const label of labels) label.textContent = weight;
    for (const caption of captions) caption.hidden = caption.dataset.wlCaption !== wlLevel;
  });
})();
