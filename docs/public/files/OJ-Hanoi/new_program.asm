mov sp, 8192
in r1
in r2
in r3
in r4
call hanoi
done:
jmp done

hanoi:
cmp r1, 0
je move_one
sub r1, r1, 1
push r1
push r2
push r3
push r4

mov r5, r3
mov r3, r4
mov r4, r5
call hanoi

pop r4
pop r3
pop r2
pop r1
call move_one

mov r5, r2
mov r2, r4
mov r4, r5
call hanoi
ret

move_one:
out r2
out 5
out r3
out 5
ret
