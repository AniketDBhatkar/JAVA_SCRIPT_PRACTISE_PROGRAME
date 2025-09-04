//Javascript Program to print the duplicate elements of an array

let size=Number(prompt("Enter the Size of Elements "));

let arrnum=[],count=0;

for(let i=0;i<size;i++)

    {
        let elements=Number(prompt(`Enter the Array Elements ${i+1}`));
        arrnum.push(elements);
    }

    console.log("Array Elements are:",arrnum);

    for(let i=0;i<arrnum.length;i++)
    {
        for(let j=i+1;j<arrnum.length;j++){
            
            if(arrnum[i]==arrnum[j]){

                   count++;
            
                console.log(`Duplicate Array elements ${arrnum[i]}=${count}`);
                break;
            }
        }
    }
 
