// Javascript Program to count the total number of vowels and consonants in a string

let str = String(prompt("Enter the String !"));

let vowels = "aeiou";
let vowelCount = 0;
let consonantCount = 0;

for (let i = 0; i < str.length; i++) {
    let ch = str[i].toLowerCase();

    // Check vowel
    if (vowels.includes(ch)) {
        vowelCount++;
        document.write(`It's a vowel: ${ch} | Vowel Count = ${vowelCount} <br>`);
    }
    // Check consonant (letters only)
    else if (ch >= "a" && ch <= "z") {
        consonantCount++;
        document.write(`It's a consonant: ${ch} | Consonant Count = ${consonantCount} <br>`);
    }
}
