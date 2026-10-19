//! 4. Nested-if :-

//! check whether num is divisible by 5 then check if it is divisible by 10 
const prompt = require("prompt-sync")({sigint:true})
// let n = +prompt("Enter the Number :")

// if(isNaN(n)){
//     console.log("Invalid input....")
// }
// else{
//     if( n % 6 === 0){
//         if( n % 10 === 0){
//             console.log(`Number ${n} is Dividible by both 6 and 10`)
//         }
//         else{
//             console.log(`Number ${n} is Dividible by both 6 but not by 10`)
//         }
//      }
//      else{
//      console.log(`Number ${n} is not Dividible by 6 therefore not checked for 10`)
//      }
// }

//! 5. Switch Case :-

let n = +prompt("Enter the number :")
switch(n){
    case 1 : console.log("Monday")
    break

    case 2 : console.log("Tuesday")
    break

    case 4 : console.log("Wednesday")
    break

    default : console.log("Bye")
}