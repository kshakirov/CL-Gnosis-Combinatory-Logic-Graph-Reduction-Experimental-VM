# Markov Assembly: Etude 2

**Status:** in progress. Descriptor ABI baseline: `dev:c5f1ba5`.

Etude 2 defines a variable-length Markov rule independently of SIMD. The current rule tape draft uses five 64-bit cells per 40-byte descriptor:

| C index | Byte offset | Value |
|---:|---:|---|
| 0 | 0 | pattern address |
| 1 | 8 | pattern length in bytes |
| 2 | 16 | prepared final-block mask |
| 3 | 24 | replacement address |
| 4 | 32 | replacement length in bytes |

The pattern and replacement are independent byte arrays. Their lengths exclude the terminating zero byte. Multiple rules will form a sequence of five-cell descriptors.

The System V AMD64 boundary passes the descriptor address in `rdi`, the working content address in `rsi`, and its logical length in `rdx`. The current etude reads the pattern address and verifies its first full SIMD block against content byte position 18; the normalized result is `1`.

Rule-dependent values are prepared once in C. The final-block mask is the first prepared field; full blocks use `0xFFFF`. The next candidate is the prepared comparison count `ceil(pattern_length / 16)`, which is agreed but not yet stored.

The position loop, all-block verification, multiple-rule iteration, replacement, tape resizing and terminal rules are not implemented. The stored tail mask is not yet consumed by ASM.

Published Wiki page: [Markov Etude 2](../../context/wiki/Markov-Etude-2.md).
