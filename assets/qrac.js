(() => {
  'use strict';
  const picker = document.getElementById('qrac-picker');
  const message = '100111';
  const centers = [78, 218, 358];
  const select = (index) => {
    const pair = Math.floor(index / 2);
    const second = index % 2 === 1;
    const x = centers[pair];
    document.getElementById('qrac-selected').setAttribute('x', String(x + (second ? 4 : -47)));
    document.getElementById('qrac-measure').setAttribute('transform', 'translate(' + x + ' 197)');
    document.getElementById('qrac-axis').setAttribute('d', second ? 'M-48 0H48' : 'M0 -48V48');
    // Update only the values, preserving the typeset success probability.
    document.getElementById('qrac-bit').textContent = String(index + 1);
    document.getElementById('qrac-qubit').textContent = String(pair + 1);
    document.getElementById('qrac-direction').textContent = second ? 'X' : 'Z';
    document.getElementById('qrac-value').textContent = message[index];
  };
  site.choices(picker, select);
})();
