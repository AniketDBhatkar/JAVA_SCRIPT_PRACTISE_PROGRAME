//Javascript Program to sort the elements of an array in ascending order

// let arr=[34,12,5,67,23,1,90]


// for(let i=0;i<arr.length;i++)
// {
//     for(let j=i+1;j<arr.length;j++)
//     {
//         if(arr[i]>arr[j])
//         {
//             let temp=arr[i];
//             arr[i]=arr[j];
//             arr[j]=temp;
//         }
//     }
// }

// console.log("Array in ascending order:",arr);


// =====Array Sort Using Sort Function====//

let arr = [34, 12, 5, 67, 23, 1, 90];

arr.sort((a, b) => a - b);

console.log("Array in ascending order:", arr);
