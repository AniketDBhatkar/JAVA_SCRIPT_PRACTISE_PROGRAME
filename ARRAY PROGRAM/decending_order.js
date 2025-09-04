//Javascript Program to sort the elements of an array in descending order

// JavaScript Program to sort array elements in ascending order

// let arr = [34, 12, 5, 67, 23, 1, 90];

// for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//         if (arr[i] < arr[j]) {
//             // Swap elements
//             let temp = arr[i];
//             arr[i] = arr[j];
//             arr[j] = temp;
//         }
//     }
// }

// console.log("Array in ascending order:", arr);

//=== sort using sort function =====

let arr1 = [34, 12, 5, 67, 23, 1, 90];

arr1.sort((a,b) => b - a);

console.log("Array in ascending order:", arr1);
