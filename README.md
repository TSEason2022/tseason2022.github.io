# Shuo Tan · Information theory and computation

[Research website](https://tseason2022.github.io/) · [Publications and BibTeX](https://tseason2022.github.io/#publications) · [Google Scholar](https://scholar.google.com/citations?user=UK-6ck8AAAAJ) · [Contact](https://tseason2022.github.io/#contact)

I am a Ph.D. student in Electrical Engineering and Computer Science at UC Irvine. I study the limits of communication and computation in networks.

## Wireless Linear Computation Broadcast

**How can two receivers use one broadcast to estimate different quantities?** In the [two-receiver example](https://tseason2022.github.io/papers/wlcbc/#example), each receiver has a noisy observation of the quantity the other wants. Switch from low to high noise. The broadcast stays fixed, but the fraction of local side information each receiver subtracts drops from 80% to 20%.

The [general design](https://tseason2022.github.io/papers/wlcbc/#design) alternates between updating the linear transmitter and receiver maps to reduce the weighted sum of mean-square errors.

[IEEE Transactions on Communications](https://ieeexplore.ieee.org/document/11733873) · [Open preprint](https://arxiv.org/abs/2608.05692) · [WLCBC-core](https://github.com/TSEason2022/WLCBC-core)

## Explore the results

| Research question | Try it in the browser | Related work |
| --- | --- | --- |
| When does treating interference as noise achieve sum capacity on **every** compatible channel? | [Move a point across the quarter disk](https://tseason2022.github.io/papers/noisy-interference/#tin-chart) | [Paper and project files](https://github.com/TSEason2022/tin-gaussian-interference-channel) |
| Can three users minimize upload and broadcast costs simultaneously? | [Toggle source bits and follow the decoding](https://tseason2022.github.io/papers/three-user/#example) | [Construction and Lean proofs](https://github.com/TSEason2022/The-Upload-Broadcast-Cost-Region-of-Three-User-Linear-Computation) |
| How reliably can a decoder retrieve one of six bits from three qubits? | [Choose a bit and inspect the measurement](https://tseason2022.github.io/papers/qrac/#one-bit) | [QRAC-LP](https://github.com/TSEason2022/QRAC-LP) |
| Which input rows does each worker need for a convolution? | [Select a strip and inspect the overlap](https://tseason2022.github.io/papers/coded-convolution/#partition) | [Remote-sensing experiments](https://tseason2022.github.io/papers/remote-sensing/#experiments) · [Patent](https://tseason2022.github.io/papers/coded-cnn-patent/) |

**AI-assisted supplemental material.** [Beyond the quarter disk](https://tseason2022.github.io/projects/tin-beyond-the-quarter-disk/) explores possible extensions of the [original interference result](https://arxiv.org/abs/2612.33640v2). The curators have not verified these extensions or proofs. See [what Lean checked](https://tseason2022.github.io/projects/tin-beyond-the-quarter-disk/#lean) before using the [formal files](https://github.com/TSEason2022/tin-beyond-the-quarter-disk).

## Preview the site locally

Use Python 3.10 or later from the repository root. No additional packages are needed for a standard build.

```sh
python3 -B _src/build.py --check
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost](http://127.0.0.1:8000/). GitHub Pages serves the checked-in HTML. After editing the [catalog](_src/publications.json) or templates, rebuild with `python3 -B _src/build.py`. See the [editing guide](_src/README.md) for figures, MathML and font credits.

© Shuo Tan. All rights reserved unless otherwise stated. Publications, [fonts](assets/fonts/) and linked projects retain their respective rights and licenses.
