// A fascinating number is a special type of number in mathematics.

// A number (with at least 3 digits) is called fascinating if, when you concatenate the number with its 2× multiple and 3× multiple, the resulting sequence contains all digits from 1 to 9 exactly once (and no zeros).

// Example: 327 is a fascinating number

// Original number = 327

// 2 × 327 = 654

// 3 × 327 = 981

// Concatenate them → 327654981

// Digits inside: 1 2 3 4 5 6 7 8 9

// All digits from 1–9 appear exactly once → So 327 is a fascinating number.


let num = Number(prompt("Enter a Number"));
let num1 = num * 3;
let num2 = num * 2;

let res = "" + num + num1 + num2;

let count = 1;

let flag = false;

for (let i = 0; i < res.length; i++) {
  if (res.includes(count)) {
    count++;
    flag = true;
  } else {
    flag = false;
    break;
  }
}

if (flag) {
  console.log("ia s fascinating number");
} else {
  console.log("not a fascinating number");
}