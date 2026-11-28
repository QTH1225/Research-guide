in r1
generate:
lsr r2, r1, 13
xor r1, r1, r2
lsl r2, r1, 17
xor r1, r1, r2
lsr r2, r1, 5
xor r1, r1, r2
out r1
jmp generate
