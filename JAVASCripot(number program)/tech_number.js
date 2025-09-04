
let num=2025;

let temp=num;

let last_digit=0,first_digit=0;


    last_digit=num%100;
    first_digit=parseInt(num/100);

let add_sum=first_digit+last_digit;

let square=add_sum*add_sum;

if(temp==square)
{
    console.log("its a tech number "+square)
}

else{
    console.log("its not tech number:"+square)
}