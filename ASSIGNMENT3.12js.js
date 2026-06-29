let word = "";
let arr = [];

for (let i = 0; S[i] != undefined; i++) {
    if (S[i] == ' ') {
        arr.push(word);
        word = "";
    } else {
        word += S[i];
    }
}

arr.push(word);

return arr;