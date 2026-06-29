let rev = "";

let len = 0;
while (S[len] != undefined)
    len++;

for (let i = len - 1; i >= 0; i--)
    rev += S[i];

if (rev == S)
    return "True";
else
    return "False";