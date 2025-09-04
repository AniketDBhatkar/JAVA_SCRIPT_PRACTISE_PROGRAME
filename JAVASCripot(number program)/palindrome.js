
let num=Number(prompt("Enter the Number"));

let temp=num;

let lastdigit,reverse=0;


while(num>0)
{
    lastdigit=num%10;
    reverse=(reverse*10)+lastdigit;
    num=parseInt(num/10);
}

if(temp===reverse)
{
    console.log("Its a Palindrome Number "+reverse)
}
else{
    console.log("its Not a Plaindrome number")
}
