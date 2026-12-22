(() => {
  'use strict';
  const initial = [1, 0, 1, 1, 0, 0, 1, 1, 0, 1];
  let bits = initial.slice();
  const buttons = Array.from(document.querySelectorAll('.bit'));
  const setText = (id, value) => {
    document.getElementById(id).textContent = value;
  };
  function evaluate(input) {
    const [a1, b1, c1, u1, v1, a2, b2, c2, u2, v2] = input;
    const t1 = a1 ^ b1 ^ c1,
      t2 = a2 ^ b2 ^ c2;
    const C1 = t1 ^ t2,
      C2 = t1 ^ u1,
      C3 = t2 ^ v2;
    const user1t1 = C2 ^ u1,
      user1t2 = C1 ^ user1t1;
    const user2t2 = C3 ^ v2,
      user2t1 = C1 ^ user2t2;
    const decoded = [
      [user1t1 ^ a1, user1t2 ^ a2],
      [user2t1 ^ b1, user2t2 ^ b2],
      [C2 ^ c1, C3 ^ c2 ^ (u2 ^ v2)],
    ];
    const wanted = [
      [b1 ^ c1, b2 ^ c2],
      [a1 ^ c1, a2 ^ c2],
      [a1 ^ b1 ^ u1, a2 ^ b2 ^ u2],
    ];
    return {
      uploads: [
        [a1, u1, a2],
        [b1, b2, v2],
        [c1, c2],
      ],
      broadcast: [C1, C2, C3],
      decoded,
      correct: decoded.every((row, i) => row.every((value, j) => value === wanted[i][j])),
    };
  }
  function render() {
    const result = evaluate(bits);
    buttons.forEach((button, i) => {
      button.textContent = String(bits[i]);
      button.setAttribute('aria-pressed', String(Boolean(bits[i])));
    });
    result.uploads.forEach((row, i) => setText('upload-' + (i + 1), row.join(' ')));
    result.broadcast.forEach((value, i) => setText('broadcast-' + (i + 1), String(value)));
    result.decoded.forEach((row, i) => setText('decoded-' + (i + 1), row.join(' ')));
    setText(
      'demo-status',
      result.correct
        ? 'All 6 demand bits recovered exactly from local information and the broadcast.'
        : 'This input did not decode correctly.',
    );
  }
  buttons.forEach((button, i) =>
    button.addEventListener('click', () => {
      bits[i] ^= 1;
      render();
    }),
  );
  document.getElementById('reset-example').addEventListener('click', () => {
    bits = initial.slice();
    render();
  });
  document.getElementById('next-example').addEventListener('click', () => {
    let state = bits.reduce((v, b, i) => v + (b << i), 0);
    state = (state + 73) % 1024;
    bits = Array.from({ length: 10 }, (_, i) => (state >> i) & 1);
    render();
  });
  render();
})();
