
let number=Number(prompt("Enter a Number")); 

// form 0 to 100 only 0,1 and neon number

let temp=number;

let square=number*number;

let last_digit=0,first_digit=0;

  last_digit=square%10;
  first_digit=parseInt(square/10);

  let add_sum=first_digit+last_digit;

  if(temp==add_sum)
    console.log("its A neon Number :"+add_sum);

  else
  
    console.log("Its not a neon Number"+add_sum);