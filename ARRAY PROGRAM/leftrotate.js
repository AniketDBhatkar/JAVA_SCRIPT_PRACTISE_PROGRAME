//  Javascript Program to left rotate the elements of an array/

let size=Number(prompt("Input the sizze of the Array"))

let arr=[];

for( let i=0;i<size;i++)
{
    let element=Number(prompt(`Enter the Array Element ${i+1}`));
    arr.push(element);
}

console.log("Original Array",arr);

let rotates=Number(prompt("Enter the Number of Roations"))

for(let i=0;i<rotates;i++)
{
    let first=arr.shift();
    arr.push(first);
}

console.log("Array after the left Roation",arr);