mov r2, 1024
read_value:
in r1
mov r3, r2
find_slot:
cmp r3, 1024
je insert
sub r4, r3, 1
load_8 r5, [r4]
cmp r5, r1
jbe insert
store_8 [r3], r5
mov r3, r4
jmp find_slot
insert:
store_8 [r3], r1
add r2, r2, 1
cmp r2, 1040
jb read_value
mov r3, 1024
emit:
load_8 r1, [r3]
out r1
add r3, r3, 1
cmp r3, r2
jb emit
done:
jmp done
