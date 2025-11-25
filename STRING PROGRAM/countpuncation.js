// Javascript Program to count the total number of punctuation characters exists in a String



let str=String(prompt("Enter the String"));

let punctuation = ".,!?;:'\"-()[]{}";

let count=0;

for(let i=0;i<str.length;i++){

    if(punctuation.includes(str[i]))

        count++;

}

document.write(`the total number of punctuation characters exists in a String ${count}`)


// Note:
// includes() is a built-in JavaScript function used to check whether a string or an array contains a specific value. It returns true if the value is found, otherwise it returns false.
