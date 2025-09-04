
// Javascript  Program to find the frequency of each element in the array

// let number=[10,20,30,10,20,30,20,30,30,10,50,60,30]

// let item=Number(prompt("Enter the Number"))

// let count=0;

// for(let i=0;i<number.length;i++)
// {
//     if(item==number[i])

//         count++

// }

// console.log(`the Frequency of occernec of element ${item}=${count}`)


// Progam using user input

let size=Number(prompt("Input the Size of the Array"));

let arr=[],count=0

for(let i=0;i<size;i++)
{
    let element=Number(prompt(`Enter the Elements ${i+1};`))

     arr.push(element);
}

console.log("Expect elemetns of Array :",arr);

let item=Number(prompt("Enter the Search Number"));

for(let i=0;i<arr.length;i++)

    {
        if(item==arr[i])

            count++
    }

    console.log(`The Frequency of Occerence of Elements ${item}=${count}`);