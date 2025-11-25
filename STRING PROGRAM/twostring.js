

// Javascript Program to count the total number of characters in a string 2

let str1=String(prompt("Enter the String 1 !"));
let str2=String(prompt("Enter the String 2 !"));
let count=0;


joinstr=str1.concat(str2)

for(let i=0;i<joinstr.length;i++){
     if(joinstr.charAt(i) !==" ")
        count++;
}

document.write(`The total number of character in two String ${count}`);