let ans = "";

for (let i = 0; S[i] != undefined; i++) {
    if (S[i] == 'Y' && S[i + 1] == 'o' && S[i + 2] == 'u') {
        ans += "Prepbytes";
        i += 2;
    } else {
        ans += S[i];
    }
}

return ans;