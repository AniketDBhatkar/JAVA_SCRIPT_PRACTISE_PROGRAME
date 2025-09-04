
//Javascript Program to print the elements of an array present on even position

let arr=[10,20,30,"Aniket",40,"Rushi","Ronny"]

for(let i=0;i<arr.length;i++){

    if((i+1)%2!=0){
        console.log(`The Elements are present in the odd position ${arr[i]}=${i+1}`);
    }
}