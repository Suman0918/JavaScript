//! 1. for loop

// for(i=0; i<=10; i+=2){
//     console.log(i);
// }
//! WAP to find the sum of numbers from 1 to n using for loop
const prompt = require("prompt-sync")({sigint:true})

//! WAP to print multiples of 5 from 1 to 50
//! WAP to check whether a given number is a palindrome or not
//! WAP to print all numbers divisible by 3 b/w 1 and 30
//! WAP to find the factorial of given number

//! Normal for loop hold the index of iterable
let arr = [10,20,30,40,50]
for(i=0 ; i<arr.length ; i+=1){
    console.log(arr[i])
}

//! 2. for-of => the iterator will directly hold the elements
for(let j of arr){
    console.log(j)
}

//! 3. for-in => used to iterate through the Object
//  i = Will hold the Keys
//  object[i] => will hold the values