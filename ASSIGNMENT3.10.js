let i = 0;

while (S1[i] != undefined || S2[i] != undefined) {
    if (S1[i] != S2[i])
        return "NO";
    i++;
}

return "YES";