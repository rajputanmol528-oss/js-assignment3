let count = {};
let ans = "";

for (let i = 0; S[i] != undefined; i++) {
    if (count[S[i]] == undefined)
        count[S[i]] = 1;
    else
        count[S[i]]++;
}

for (let ch = 97; ch <= 122; ch++) {
    let c = String.fromCharCode(ch);
    if (count[c] > 1)
        ans += c + count[c];
}

return ans;