// Javascript Program to print the elements of an array present on even position

let size=Number(prompt("Enter the Size of an Elements"));

let arr=[];

for(let i=0;i<size;i++)
{
    let elements=prompt(`Enter the Elements of an Array ${i+1}`);
    arr.push(elements);
}

for(let i=0;i<arr.length;i++)
{
    if((i+1)%2==0)
    {
        console.log(`The Elements are present in the even position ${arr[i]}=${i+1}`);
    }
}