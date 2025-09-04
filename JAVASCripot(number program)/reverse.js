

let num=Number(prompt("Enter a Number"));

let reverse=0;

while(num>0)
{
    let last_number=num%10;
    reverse=reverse*10+last_number;
    num=parseInt(num/10);
}

console.log("Reverse Number :"+reverse);