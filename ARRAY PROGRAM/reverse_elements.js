//Javascript Program to print the elements of an array in reverse order

let size=Number(prompt("Enter the Size of the Elements"));

let arr=[];

for(let i=0;i<size;i++)
{
 let elememts=prompt("Enter the Elements of an Array !")
arr.push(elememts);
}

let reverse_arr=arr.reverse()

console.log("This are the Reverse Elements of an Array",reverse_arr);