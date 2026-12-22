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
    setText('conv-input', 'Rows ' + input);
    setText('conv-output', 'Rows ' + output);
    setText(
      'conv-caption',
      'Input rows ' +
        input +
        ' produce output rows ' +
        output +
        '. The dark blue patch gives the dark green cell.',
    );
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
