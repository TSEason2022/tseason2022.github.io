(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const chart = byId('tin-chart');
  const controls = byId('point-controls');
  const examples = byId('point-caption').querySelectorAll('[data-point]');
  const description = byId('tin-region-desc');
  const summary = description.textContent.split(' At (')[0];
  const inputs = [byId('tin-u1'), byId('tin-u2')];
  const outputs = byId('tin-adjust').querySelectorAll('output');
  const choices = controls.querySelectorAll('button');
  const visibility = (id, visible) => byId(id).setAttribute('visibility', visible ? 'visible' : 'hidden');

  function render() {
    // Integer hundredths keep both the line and the circular boundary exact.
    const [x, y] = inputs.map(el => Math.round(100 * Number(el.value)));
    const px = 42 + 3.1 * x;
    const py = 360 - 3.1 * y;
    const preset = y === 80 ? String(x / 100) : '';
    const active = [...choices].some(b => b.dataset.u === preset);
    inputs.forEach((el, i) => { outputs[i].value = Number(el.value).toFixed(2); });
    byId('tin-example').setAttribute('transform', 'translate(' + (px - 228) + ' ' + (py - 112) + ')');
    const label = '(' + x / 100 + ', ' + y / 100 + ')';
    byId('tin-label').textContent = label;
    description.textContent = summary + ' The marked point is ' + label + '.';
    visibility('tin-leader', active);
    visibility('tin-label', active);
    visibility('tin-guides', !active);
    if (!active) byId('tin-guides').setAttribute('d', 'M' + (228 - x * 3.1) + ' 112H228v' + y * 3.1);
    const nearText = (px < 213 && py > 242 && py < 322) || (px > 273 && py > 75 && py < 181);
    byId('tin-annotations').setAttribute('opacity', !active && nearText ? '.28' : '1');

    for (const choice of choices) choice.setAttribute('aria-pressed', String(choice.dataset.u === preset));
    for (const example of examples) example.hidden = example.dataset.point !== preset;
    byId('tin-evaluation').hidden = active;
    if (active) return;

    const square = x * x + y * y;
    byId('tin-total').textContent = String(square / 10000);
    byId('tin-comparison').style.display = square === 10000 ? 'none' : '';
    byId('tin-relation').textContent = square === 10000 ? '=' : square > 10000 ? '>' : '<';
    byId('tin-conclusion').textContent = square > 10000
      ? 'Outside the quarter disk, TIN fails to achieve sum capacity on at least one compatible channel.'
      : square === 10000
        ? 'The arc is included. TIN achieves sum capacity on every compatible channel.'
        : x + y <= 100
          ? 'The 2009 bound already guarantees TIN optimality on every compatible channel.'
          : 'Beyond the 2009 triangle, the quarter-disk theorem still guarantees TIN optimality on every compatible channel.';
  }

  function move(event) {
    const transform = chart.getScreenCTM();
    if (!transform) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(transform.inverse());
    // The range controls clamp the point to the plotted square.
    inputs[0].value = Math.round((point.x - 42) / 3.1) / 100;
    inputs[1].value = Math.round((360 - point.y) / 3.1) / 100;
    render();
  }
  chart.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    chart.setPointerCapture(event.pointerId);
    move(event);
  });
  chart.addEventListener('pointermove', event => {
    if (chart.hasPointerCapture(event.pointerId)) move(event);
  });
  inputs.forEach(el => el.addEventListener('input', render));
  site.choices(controls, (_, button) => {
    inputs[0].value = button.dataset.u;
    inputs[1].value = '0.8';
    render();
  });
  chart.classList.add('interactive');
  byId('tin-adjust').hidden = false;
  render();
})();
