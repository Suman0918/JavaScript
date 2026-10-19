//! 1. if AND 2. if-else
let age = 18;
if(age >= 18){
    console.log("Eligible for Vote")
}
else{
    console.log('Not Eligible for vote')

}

//! 3. if-else if
let n = true;
if(typeof n !== "number"){
    console.log('n is not a number')
}
else if(n > 0){
    console.log('n is Positive')
}
else if(n < 0){
    console.log('n is negative')
}
else{
    console.log('n is Zero')
}

//! Prompt package is used to take input from Users (not present at server side)
//! Install Prompt sync using npm install prompt-sync
//! To access this package make it const: require("prompt-sync")({sigint : true})

//! It accepts the input datatype in String Format
//! Type Casting (String -> Number)
// 1.Number() --> whole Number
// 2.parseInt() --> Int
// 3.parseFloat() --> float
// 4. Unary Operator (+) 


const prompt = require('prompt-sync')({sigint:true})
let num = +prompt("Enter the Number :")
console.log(typeof num)
 if (isNaN(num)){
    console.log('Please Enter a Valid Number')
 }
 else if (num == 0){
    console.log('Number is Zero')
 }
else if( num % 2 == 0){
    console.log('Number is Even')
}
else{
    console.log('Number is Odd')
}
