[[English|Markov-Etude-2]] | [[Русский|Markov-Etude-2-RU]]

# Markov Assembly: Etude 2

**Status:** in progress. Descriptor ABI baseline: `dev:c5f1ba5`. The all-block loop is verified in commit `dev:8a059e5`.

## Purpose

Define a variable-length Markov rule independently of the SIMD execution method. The first etude stored rule data inside a fixed 64-byte record. The second etude separates variable-length byte sequences from their fixed-size descriptor.

## Rule tape

The rule tape is an array of 64-bit cells. The current draft uses six consecutive cells for one rule:

| C index | Byte offset | Value |
|---:|---:|---|
| 0 | 0 | pattern address |
| 1 | 8 | pattern length in bytes |
| 2 | 16 | address of the SIMD mask array |
| 3 | 24 | replacement address |
| 4 | 32 | replacement length in bytes |
| 5 | 40 | number of SIMD blocks |

One draft descriptor occupies 48 bytes. The mask address points to an array of 64-bit masks, one for each 16-byte block.

The pattern and replacement are independent byte arrays. Their lengths do not include the terminating zero byte. A future tape of multiple rules is a sequence of these six-cell descriptors.

## C/assembly boundary

`etude2.c` passes:

| System V AMD64 register | Value |
|---|---|
| `rdi` | address of the rule tape |
| `rsi` | address of the working content |
| `rdx` | logical content length |

The current etude loops over all three SIMD blocks of the 36-byte pattern. At each iteration it loads the corresponding mask and compares the pattern block with content beginning at byte position 18. The function returns normalized result `1`.

## Preparation decision

Values that depend only on a rule are prepared once in C instead of being recomputed in the assembly loop. C builds the mask array: full blocks use `0xFFFF`, and the last block uses the mask for its significant bytes. The block count `ceil(pattern_length / 16)` is also computed in C and stored in the descriptor.

This keeps mask selection and block-count calculation out of the assembly loop.

## Boundary of the result

The etude verifies all blocks at one fixed content position. Searching across positions, iteration over multiple rules, replacement, tape resizing and terminal rules are not implemented. The content position is currently hard-coded to byte offset 18.
