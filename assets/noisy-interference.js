(() => {
  'use strict';
  const byId = (id) => document.getElementById(id);
  const controls = byId('point-controls');
  const caption = byId('point-caption');
  const description = byId('tin-region-desc');
  const summary = description.textContent.split(' At (')[0];
  const examples = {
    0.2: '0.2 + 0.8 = 1. On this line, the 2009 result already guarantees that treating interference as noise achieves sum capacity.',
    0.6: caption.textContent,
    0.8: '0.8² + 0.8² = 1.28. For this pair, the two channels in Section 03 give opposite answers.',
  };
  site.choices(controls, (index, button) => {
    const u = button.dataset.u;
    // Keep u₂ fixed at 0.8. One horizontal unit spans 310 SVG units.
    byId('tin-example').setAttribute(
      'transform',
      'translate(' + Math.round((Number(u) - 0.6) * 310) + ' 0)',
    );
    byId('tin-label').textContent = '(' + u + ', 0.8)';
    caption.textContent = examples[u];
    description.textContent = summary + ' The marked point is ' + byId('tin-label').textContent + '.';
  });
})();
