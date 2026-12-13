[[English|Markov-Etude-2]] | [[Русский|Markov-Etude-2-RU]]

# Markov Assembly: Etude 2

**Status:** in progress. Descriptor ABI baseline: `dev:c5f1ba5`. The first SIMD block is verified in the current etude after that baseline.

## Purpose

Define a variable-length Markov rule independently of the SIMD execution method. The first etude stored rule data inside a fixed 64-byte record. The second etude separates variable-length byte sequences from their fixed-size descriptor.

## Rule tape

The rule tape is an array of 64-bit cells. The current draft uses five consecutive cells for one rule:

| C index | Byte offset | Value |
|---:|---:|---|
| 0 | 0 | pattern address |
| 1 | 8 | pattern length in bytes |
| 2 | 16 | prepared mask for the final SIMD block |
| 3 | 24 | replacement address |
| 4 | 32 | replacement length in bytes |

One draft descriptor occupies 40 bytes. The former odd/even address-length rule no longer applies after adding the mask; consumers use named offsets from this table.

The pattern and replacement are independent byte arrays. Their lengths do not include the terminating zero byte. A future tape of multiple rules is a sequence of these five-cell descriptors.

## C/assembly boundary

`etude2.c` passes:

| System V AMD64 register | Value |
|---|---|
| `rdi` | address of the rule tape |
| `rsi` | address of the working content |
| `rdx` | logical content length |

The ABI baseline confirmed that `NAM_unleashed` can read descriptor fields. The current etude additionally reads the pattern address, compares the first 16 bytes with the content at byte position 18, converts the SIMD comparison to a mask and returns the normalized result `1`.

## Preparation decision

Values that depend only on a rule are prepared once in C instead of being recomputed in the assembly loop. The first such field is the mask of the final, possibly partial, 16-byte block. Full blocks use the constant mask `0xFFFF`.

The next candidate is the prepared number of SIMD comparisons required for the pattern: `ceil(pattern_length / 16)`. This field is agreed as the next subject of the etude; it is not present in the descriptor yet.

## Boundary of the result

The etude has not yet implemented the position loop, all-block pattern verification, iteration over multiple rules, replacement, tape resizing or terminal rules. The stored tail mask is not yet consumed by ASM. SIMD processes a pattern in 16-byte chunks; it does not constrain the total pattern length or determine the rule representation.
