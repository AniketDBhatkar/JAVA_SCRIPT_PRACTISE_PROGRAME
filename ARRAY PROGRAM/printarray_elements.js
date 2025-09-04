 //Javascript Program to print the elements of an array

 let size=Number(prompt("Enter the Size of an Array"));

 let arr=[];

 for(let i=0;i<size;i++)
 {
    let elememts=Number(prompt(`Enter the Array Elements ${i+1}`));

    arr.push(elememts);
 }

 console.log("Array elements are :",arr);
