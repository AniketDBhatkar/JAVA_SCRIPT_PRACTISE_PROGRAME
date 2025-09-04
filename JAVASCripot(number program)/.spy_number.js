
let number=132;

let last_digit=0,sum=0,product=1;

while(number>0)
{
    last_digit=number%10;
    sum=sum+last_digit;
    product=product*last_digit
    number=parseInt(num/10);
}

if(sum==product)
{
    console.log("Its a Spy Number :"+sum);
}

else
{
    console.log("Its Not a Spy Number"+Sum)
}