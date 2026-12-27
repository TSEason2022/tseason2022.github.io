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

  let currentX, currentY;
  function render() {
    // Integer hundredths keep both the line and the circular boundary exact.
    const [x, y] = inputs.map(el => Math.round(100 * Number(el.value)));
    if (x === currentX && y === currentY) return;
    currentX = x;
    currentY = y;
    const px = 42 + 3.1 * x;
    const py = 360 - 3.1 * y;
    const preset = y === 80 ? String(x / 100) : '';
    const active = [...choices].some(b => b.dataset.u === preset);
    inputs.forEach((el, i) => {
      const value = Number(el.value).toFixed(2);
      outputs[i].value = value;
      el.setAttribute('aria-valuetext', value);
    });
    byId('tin-example').setAttribute('transform', 'translate(' + (px - 228) + ' ' + (py - 112) + ')');
    const label = '(' + x / 100 + ', ' + y / 100 + ')';
    byId('tin-label').textContent = label;
    description.textContent = summary + ' The marked point is ' + label + '.';
    visibility('tin-leader', active);
    visibility('tin-label', active);
    visibility('tin-guides', !active);
    if (!active) byId('tin-guides').setAttribute('d', `M42 ${py}H${px}V360`);
    // Fade only the annotation the marker actually crosses.
    const nearLine = px > 60 && px < 210 && py > 242 && py < 321;
    const nearArc = px > 280 && py > 78 && py < 158;
    byId('tin-2009').setAttribute('opacity', nearLine ? '.38' : '1');
    byId('tin-2026').setAttribute('opacity', !active && nearArc ? '.38' : '1');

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

  function chartPoint(event) {
    const transform = chart.getScreenCTM();
    if (!transform) return null;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(transform.inverse());
    return { x: (point.x - 42) / 3.1, y: (360 - point.y) / 3.1 };
  }

  function place(point) {
    if (!point) return;
    // The range controls clamp the point to the plotted square.
    inputs[0].value = Math.round(point.x) / 100;
    inputs[1].value = Math.round(point.y) / 100;
    render();
  }

  let drag;
  chart.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    const touch = event.pointerType === 'touch';
    // Away from the handle, allow the browser to distinguish scrolling from a tap.
    if (touch && event.target !== byId('tin-hit')) return;
    const point = chartPoint(event);
    if (!point) return;
    chart.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, dx: touch ? point.x - currentX : 0, dy: touch ? point.y - currentY : 0 };
    if (!touch) place(point);
  });
  chart.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId || !chart.hasPointerCapture(event.pointerId)) return;
    const point = chartPoint(event);
    if (point) place({ x: point.x - drag.dx, y: point.y - drag.dy });
  });
  chart.addEventListener('pointerup', event => {
    if (event.isPrimary && event.pointerType === 'touch' && drag?.id !== event.pointerId) place(chartPoint(event));
  });
  chart.addEventListener('lostpointercapture', event => {
    if (drag?.id === event.pointerId) drag = null;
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
