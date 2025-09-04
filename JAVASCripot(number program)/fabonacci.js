
let number=Number(prompt("Enter A number"))
let n1=0,n2=1,n3;

console.log("n1="+n1+ "n2="+n2)

for(i=2;i<number;i++)
{
    n3=n1+n2;
    console.log("Fabonacci Number"+n3);
    n1=n2;
    n2=n3;

}