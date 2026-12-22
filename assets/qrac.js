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
    document.getElementById('qrac-answer').textContent =
      'For bit ' +
      (index + 1) +
      ', measure qubit ' +
      (pair + 1) +
      ' along ' +
      (second ? 'X' : 'Z') +
      '. The probability of reading the correct value, ' +
      message[index] +
      ', is ½(1 + 1/√2).';
  };
  site.choices(picker, select);
})();
