//  Javascript Program to determine whether two strings are the anagram

let str1=String(prompt("Enter the String1 !"));

let str2=String(prompt("Enter the String2 !"));

str1=str1.toLowerCase().replace(/ /g,"");

str2=str2.toLowerCase().replace(/ /g,"");

if(str1.length!==str2.length)
{
    document.write(`Not Anagrams String 1: ${str1} and  String 2 : ${str2}`)
}

else{

    let soretedstr1=str1.split("").sort().join("");
    let soretedstr2=str2.split("").sort().join("");

    if(soretedstr1===soretedstr2)
    {
        document.write(`Both Strings are Anagrams String1 : ${str1} and String2 : ${str2}`);
    }

    else{
        document.write("Not Anagram")
    }
}