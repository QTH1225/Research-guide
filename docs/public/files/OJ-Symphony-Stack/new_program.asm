mov sp, 8192

read_next:
in r1
cmp r1, zr
je pop_value

sub sp, sp, 4
store_32 [sp], r1
jmp read_next

pop_value:
load_32 r1, [sp]
add sp, sp, 4
out r1
jmp read_next
