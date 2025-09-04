
// Javascript Program to print the largest element in an array

let size=Number(prompt("Enter the Size of an Array"));

let arrnum=[];


for(let i=0;i<size;i++)
    {
        let elements=Number(prompt(`Enter the Array Element ${i+1}`));
        
        arrnum.push(elements);
    }
    
    console.log(`Array Elements are : ${arrnum}`);
    
    let largets_element=arrnum[0];
    
for(let i=1;i<arrnum.length;i++)
{
    if(arrnum[i]>largets_element)
        largets_element=arrnum[i];
        
}

console.log("The Largest Elements of an Array :",largets_element);