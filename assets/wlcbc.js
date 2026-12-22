(() => {
  const controls = document.querySelector('.wl-controls');
  if (!controls) return;
  const figure = controls.closest('.hero-art') || controls.parentElement;
  const caption = figure.querySelector('.wl-caption');
  // Exact values of 1 / (1 + v) for v = 1/4, 1, and 4.
  const levels = {
    low: [
      '0.8',
      'At side-information noise variance ¼, each receiver subtracts four fifths of its local observation before scaling the result.',
    ],
    medium: ['0.5', caption.textContent],
    high: [
      '0.2',
      'At side-information noise variance 4, each receiver subtracts just one fifth of its local observation before scaling the result.',
    ],
  };
  site.choices(controls, (index, button) => {
    const [weight, explanation] = levels[button.dataset.wlLevel];
    for (const label of figure.querySelectorAll('[data-wl-weight]')) label.textContent = weight;
    caption.textContent = explanation;
  });
})();
