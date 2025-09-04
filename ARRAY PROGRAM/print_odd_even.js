 //Javascript Program to Print Odd and Even Numbers from an array

 let size=Number(prompt("Enter the size of an Elements"));

 let arr=[];

 for(let i=0;i<size;i++)
 {
    let elements=Number(prompt("Isnert the Elements in an Arrary:"));

    arr.push(elements);
 }

 console.log("Inserts Elements in an Array :"+arr);

 for(let i=0;i<arr.length;i++)
 {
    if((i+1)%2==0)
    {
        console.log("Even Number :"+arr[i]);
    }
 }

 for(let i=0;i<arr.length;i++)
 {
    if((i+1)%2!=0)
    {
        console.log("Odd Number :"+arr[i]);
    }
 }
 