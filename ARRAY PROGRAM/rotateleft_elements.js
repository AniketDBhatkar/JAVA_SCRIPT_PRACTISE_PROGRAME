//Javascript Program to right rotate the elements of an array

let arr=[10,20,30,40,50,60,70,80,90,100];


let rotates=4;

for(let i=0;i<rotates;i++)
{
    let first=arr.pop();
    arr.unshift(first);
}

console.log("Array after the left Roation",arr);