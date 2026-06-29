let A = 0, D = 0;

for (let i = 0; S[i] != undefined; i++) {
    if (S[i] == 'A')
        A++;
    else
        D++;
}

if (A > D)
    return "Aditya";
else if (D > A)
    return "Danish";
else
    return "Draw";