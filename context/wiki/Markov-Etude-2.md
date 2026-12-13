[[English|Markov-Etude-2]] | [[Русский|Markov-Etude-2-RU]]

# Markov Assembly: Etude 2

**Status:** in progress. Verified baseline: `dev:c5f1ba5`.

## Purpose

Define a variable-length Markov rule independently of the SIMD execution method. The first etude stored rule data inside a fixed 64-byte record. The second etude separates variable-length byte sequences from their fixed-size descriptor.

## Rule tape

The rule tape is an array of 64-bit cells. Four consecutive cells describe one rule:

| C index | Byte offset | Value |
|---:|---:|---|
| 0 | 0 | pattern address |
| 1 | 8 | pattern length in bytes |
| 2 | 16 | replacement address |
| 3 | 24 | replacement length in bytes |

One descriptor occupies 32 bytes. With one-based positions, odd positions contain addresses and even positions contain lengths. With zero-based C indices, addresses use even indices and lengths use odd indices.

The pattern and replacement are independent byte arrays. Their lengths do not include the terminating zero byte. A future tape of multiple rules is a sequence of these four-cell descriptors.

## C/assembly boundary

`etude2.c` passes:

| System V AMD64 register | Value |
|---|---|
| `rdi` | address of the rule tape |
| `rsi` | address of the working content |
| `rdx` | logical content length |

The etude confirmed that `NAM_unleashed` can read descriptor fields through this ABI. The verified version reads the pattern and replacement lengths at offsets 8 and 24, returns their sum, and the C assertion observes `49`.

## Boundary of the result

The etude has not yet implemented rule search, iteration over multiple rules, replacement, tape resizing or terminal rules. SIMD will later process a pattern in 16-byte chunks; it does not constrain the total pattern length or determine the rule representation.
