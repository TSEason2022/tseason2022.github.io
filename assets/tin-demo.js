// The static figure and worked example remain readable without scripting.
(() => {
  const group = document.getElementById('tin-pairs');
  const dot = document.getElementById('tin-marker');
  const choices = [...group.querySelectorAll('button')];
  function select(button) {
    const u = Number(button.dataset.u);
    const v = button.dataset.v === 'sqrt-e' ? Math.sqrt(Math.E) : Number(button.dataset.v);
    dot.setAttribute('cx', 48 + 135 * u);
    dot.setAttribute('cy', 298 - 135 * v);
    for (const item of choices) {
      item.setAttribute('aria-pressed', String(item === button));
      document.getElementById(item.getAttribute('aria-controls')).hidden = item !== button;
    }
  }
  for (const item of choices) item.addEventListener('click', () => select(item));
  select(group.querySelector('[aria-pressed="true"]'));
  group.hidden = false;
})();
