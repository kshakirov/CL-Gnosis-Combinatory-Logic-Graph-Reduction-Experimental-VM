.section .text
.global NAM_unleashed
.type NAM_unleashed, @function

# int num_unleashed(rule_tape, content)
# %rdi = rule tape start, 64bit integers: address of template, length, it's mask, replacement, its length
# %rsi = content start
# %rdx = content length

NAM_unleashed:
	movq $0,%r11
nam_position_loop:
	cmp 40(%rdi),%r11 // here I try to put количество симд блоков
	jz nam_quit
	movq %r11, %r8
	shl $4, %r8
	add (%rdi), %r8
	movq %r11, %r10
	shl $3, %r10
	add 16(%rdi), %r10
	movw  (%r10),%cx # putting the mask here
	movq %r11, %r9
	shl $4, %r9
	add %rsi, %r9
	add $18, %r9
	movdqu (%r9), %xmm0
	movdqu (%r8), %xmm1
	pcmpeqb %xmm1, %xmm0 #cmp	
	pmovmskb %xmm0, %eax #here will be the results
	and	 %cx, %ax  #nullify 32 major bits
	cmp    %cx, %ax #cmp edx - eax
	jnz nam_quit
	add $1, %r11
	jmp nam_position_loop
nam_quit:
	sete    %al
	movzbl %al, %eax # just extending al to all eax 0s instead previous values
	
    ret

.size NAM_unleashed, .-NAM_unleashed

.section .note.GNU-stack,"",@progbits





.section .text
.global simd_match16
.type simd_match16, @function

# int simd_match16(position, pattern, mask)
# %rdi = адрес текущей позиции в рабочем буфере
# %rsi = адрес 16-байтового образца
# %edx = маска значимых байтов образца
# %eax = 1 при совпадении, иначе 0
simd_match16:
    movdqu  (%rdi), %xmm0
    movdqu  (%rsi), %xmm1
    pcmpeqb %xmm1, %xmm0
    pmovmskb %xmm0, %eax
    andl    %edx, %eax
    cmpl    %edx, %eax
    sete    %al
    movzbl  %al, %eax
    ret

.size simd_match16, .-simd_match16

.section .note.GNU-stack,"",@progbits



# %r9 содержит адрес начала текущего правила. Значит:

# r9 + 0  → начало alpha
# r9 + 16 → начало beta
# r9 + 32 → маска
# r9 + 36 → длина alpha
# r9 + 40 → длина beta

	
	
.macro TRY_RULE tape, tape_position, rules, rule_idx, length
    movq \length, %r8
    sub \tape_position,%r8 	
    movq \rule_idx, %r9  # first we put the rule index
    shl $6, %r9  # then  we multiply it  by 64 it is a rule fixed size
    add \rules, %r9	 # here we add rules offset, kind of an array offset or index
    movl 36(%r9),%eax  # reading 	
    cmp %rax, %r8	
    jb local_exit\@

    movq    \tape, %r8  # tape address
    add \tape_position, %r8 # its offset current	
    movdqu  (%r8), %xmm0  # here you have the to search where
    movdqu  (%r9), %xmm1  #here you can see
    pcmpeqb %xmm1, %xmm0  # here the parallel cmp by byte 
    pmovmskb %xmm0, %eax  #here we move mask to eax 
    andl    32(%r9), %eax   # here we do AND with rules and masks to see the real length of cmp
    cmpl    32(%r9), %eax # compare long - l, means with sign 
local_exit\@: sete    %al    # set flag 1 or 0 if the previous comparison is 
    movzbl  %al, %eax # move byte and expand it with zeros
.endm

.macro REPLACE_RULE
	movq $0, %r11
copy_loop\@:
	cmp 40(%r9), %r11d
	jz exit\@
	movb 16(%r9,%r11,1), %al
	movb %al, (%r8,%r11,1)	
	add $1, %r11
	jmp copy_loop\@
exit\@:	
.endm




.section .text
.global markovNAM
.type markovNAM, @function

# int markovNAM(buffer,position)
# %rdi = лента буфер
# %rsi = длина ленты
# %rdx = будущие правила
# %rcx = количество правил 	
# %r11 = индекс текущего правила 
# %r10 = текущая позиция на ленте	
markovNAM:
position_loop:
	
	#movq %rsi, %rax
	movq $0, %r10
external_loop:
	cmp %rsi, %r10		
	jae exit
	movq $0,%r11 # index of first rule		
inner_loop:
	# here run the rule macro or simd_match16
	# here check if 1 loop back from the 0th rule if not go with anoter rule
	cmp %rcx, %r11
	jae next_position
	TRY_RULE %rdi, %r10, %rdx, %r11, %rsi
	cmp $0, %eax
	jnz same_position
	add $1, %r11
	jmp inner_loop
next_position:

	add $1, %r10
	jmp external_loop
same_position:
	REPLACE_RULE
	jmp external_loop
	
exit:
    movq %r10,%rax		
    ret	
	
	


.size markovNAM, .-markovNAM

.section .note.GNU-stack,"",@progbits
