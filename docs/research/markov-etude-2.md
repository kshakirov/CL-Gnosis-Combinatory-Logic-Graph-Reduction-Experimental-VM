# Markov Assembly: Etude 2

**Status:** in progress. Verified baseline: `dev:c5f1ba5`.

Etude 2 defines a variable-length Markov rule independently of SIMD. The rule tape is an array of 64-bit cells; four cells form one 32-byte descriptor:

| C index | Byte offset | Value |
|---:|---:|---|
| 0 | 0 | pattern address |
| 1 | 8 | pattern length in bytes |
| 2 | 16 | replacement address |
| 3 | 24 | replacement length in bytes |

The pattern and replacement are independent byte arrays. Their lengths exclude the terminating zero byte. Multiple rules will form a sequence of four-cell descriptors.

The System V AMD64 boundary passes the descriptor address in `rdi`, the working content address in `rsi`, and its logical length in `rdx`. The verified version of `NAM_unleashed` reads lengths at offsets 8 and 24, returns their sum, and the C assertion observes `49`.

Search, multiple-rule iteration, replacement, tape resizing and terminal rules are not implemented. SIMD will process patterns in 16-byte chunks without defining or limiting the total rule representation.

Published Wiki page: [Markov Etude 2](../../context/wiki/Markov-Etude-2.md).
