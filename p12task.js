//! To Check the num is divisible by 5 and 10

const prompt = require("prompt-sync")({sigint:true})
// let num = +prompt("Enter the Number :")
// if (isNaN(num)){
//     console.log("Invalid input...")
// }
// else if(num % 5 == 0 && num % 10 == 0 && num != 0){
//     console.log(`Number ${num} is Divisible by Both 5 and 10`)
// }
// else{
//     console.log(`Number ${num} is not divisible by 5 and 10`)
// }

//! To Check the Greatest among 3 Numbers

// const prompt = require('prompt-sync')({sigint:true})
// let n1 = +prompt("Enter the Number 1 :")
// let n2 = +prompt("Enter the Number 2 :")
// let n3 = +prompt("Enter the Number 3 :")
// if(isNaN(n1) && isNaN(n2) && isNaN(n3)){
//     console.log("Invalid input....")
// }
// else if( n1>=n2 && n1>=n3 ){
//     console.log(`${n1} is greatest number`)
// }
// else if( n2>=n1 && n2>=n3 ){
//     console.log(`${n2} is greatest number`)
// }
// else{
//     console.log(`${n3} is greatest`)
// }

//! To Check Whether the num is positive even , positive odd

// const prompt = require('prompt-sync')({sigint:true})
// let n = +prompt("Enter the Number :")

// if(isNaN(n)){
//     console.log("Invalid Input...")
// }
// else if( n > 0 && n % 2 == 0){
//     console.log(`Number ${n} is Positive Even`)
// }
// else if( n >0 ){
//     console.log(`Number ${n} is Positive odd`)
// }
// else{
//     console.log(`Number ${n} is Neither Positive Even nor Positive Odd`)
// }

//! To Calculate a Shopping Discount based on the purchase Amount
// const prompt = require("prompt-sync")({sigint:true})
// let amt = +prompt("Enter The Purchase Amount :")
// let dis = +prompt("Enter the Discount Percentage (%) :")
// let disamt = (amt * dis) / 100
// let finalamt = amt - disamt
// console.log(`Discount Amount : Rs ${disamt}`)
// console.log(`Final Payable Amount : Rs ${finalamt}`)

//! To Check whetrher the given num is Single,Two,Three digit

let n = +prompt("Enter the Number :")
if(( n >= 0 && n <= 9 ) || (n >= -9 && n <= 0)){
    console.log("Single digit")
}
else if(( n >= 10 && n <= 99 ) || (n >= -99 && n <= -10)){
    console.log("double digit")
}
else if(( n >= 100 && n <= 999 ) || (n >= -999 && n <= -100)){
    console.log("triple digit")
}
else{
    console.log("Neither of 3")
}