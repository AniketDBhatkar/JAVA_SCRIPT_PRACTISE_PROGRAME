// Javascript Program to print the smallest element in an array

let numberarr=[80,30,50.,60.80,100];

let smallest_element=numberarr[0];

for(let i=0;i<numberarr.length;i++)
{
    if(numberarr[i]<smallest_element)
    {
        smallest_element=numberarr[i];

    }
}

console.log(`The Smallest Elements of Array ${smallest_element}`)