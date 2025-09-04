
let number = 145;

let temp=number;

let last_digits=0;

let sum = 0;

while (number > 0) 
    {
    last_digit= number % 10;

    let fact = 1;

    for (let i = last_digits; i > 0; i--) 
        
    {
        fact = fact * i;
    }
    
    sum = sum + fact;
    number=parseInt(number/10);

}

if(temp===sum)

    console.log("its peterson Number"+sum)

    else
        console.log("its not peterson number "+sum)