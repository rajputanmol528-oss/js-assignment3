let vowels = 0;
let consonants = 0;

for (let i = 0; S[i] != undefined; i++) {

    if (
        S[i] == 'a' || S[i] == 'e' || S[i] == 'i' ||
        S[i] == 'o' || S[i] == 'u' ||
        S[i] == 'A' || S[i] == 'E' || S[i] == 'I' ||
        S[i] == 'O' || S[i] == 'U'
    ) {
        vowels++;
    } else {
        consonants++;
    }
}

return [vowels, consonants];