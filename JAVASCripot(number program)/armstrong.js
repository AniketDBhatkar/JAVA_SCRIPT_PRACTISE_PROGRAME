
let num=Number(prompt("Enter The Number You want to check"))

let temp=num;

let sum=0;

 let digits_length=num.toString().length;

while(num>0)

    {
        let last_digit=num%10;
        sum=sum +(last_digit**digits_length);
        num=parseInt(num/10); 

        //Instead of ParseInt We Can Use Math.Floor Function
    }


    if(temp===sum)
    {
        console.log("Its ArmStrong Number :"+sum);
    }

    else
    {
        console.log("Its not Armstrong Number"+sum);
    }