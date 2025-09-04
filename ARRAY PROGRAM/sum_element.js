// Javascript Program to print the sum of all the items of the array

let size=Number(prompt("Enter the  Size of an Array"));

let arr=[],sum=0;

for(let i=0;i<size;i++)
{
    let elements=Number(prompt("Insert The Elements Of an Array"));

    arr.push(elements);
}

console.log(`The Insert Elements are :${arr}`);


for(let i=0;i<arr.length;i++)
{
    sum=sum+arr[i];
}

console.log(`The sum of the elements are :${sum}`);