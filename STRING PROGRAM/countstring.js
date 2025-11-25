

let str = prompt("Enter the string");
let count = 0;

for (let i = 0; i < str.length; i++) {
    if (str.charAt(i) !== " ") {
        count++;
    }
}

document.write(`count letter ${count}`);
