(() => {
  const controls = document.getElementById('conv-controls');
  if (!controls) return;
  const setText = (id, value) => {
    document.getElementById(id).textContent = value;
  };
  const select = (index) => {
    // Four input rows span two stride-one output rows for a 3 × 3 filter.
    const first = 2 * index + 1;
    const input = first + '–' + (first + 3);
    const output = first + '–' + (first + 1);
    document.getElementById('conv-window').setAttribute('transform', 'translate(0 ' + 38 * index + ')');
    setText('conv-input-value', input);
    setText('conv-output-value', output);
    setText('conv-caption-input', input);
    setText('conv-caption-output', output);
    setText(
      'conv-desc',
      'A 3 by 3 filter slides one cell at a time. Input rows ' +
        input +
        ' supply output rows ' +
        output +
        '. Adjacent input strips share two rows.',
    );
  };
  site.choices(controls, select);
})();
