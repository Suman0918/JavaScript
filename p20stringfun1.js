//! String Built-in functions

let insti = "hello"
let insti2 = "NamasTe"
let place = "Bengaluru"

//! 1. touppercase() :-
console.log(insti.toUpperCase())

//! 2. tolowercase() :-
console.log(insti2.toLowerCase())

//! 3. length() :-
console.log(insti2.length)

//! 4.slice() :- supports negative indexing but Slicing works only from left to right
console.log(insti.slice(1,3))

//! 5. replace() :-
console.log(place.replace("Bengal","Mys"))

//! 6. concat() :-
console.log(insti2.concat(place))

//! 7. trim() :- Removes the leading and trailing white space and line terminator characters from a string.
let str = "               Space    "
console.log(str.trim())

//! 8. trimstart() :- Removes the leading white space and line terminator characters from a string.
let str1 ="                Start   "
console.log(str1.trimStart())

//! 9. trimend) :- Removes the trailing white space and line terminator characters from a string.
let str2 ="                end   "
console.log(str2.trimEnd())

//! 10. split("sep",end value) :- it Splites the elements based on the separator given by the user and returs it in an array
let personal = "My Name is Raju and i am 20 $ years old "
console.log(personal.split(" ",3))
console.log(personal.split("$"))

//! 11. Padstart (max len,"fill char") :- Same as Zfill , Pads the fill char at the leading position
let s = "pyspiders"
console.log(s.length)
console.log(s.padStart(9,"$"))
console.log(s.padStart(15,"$"))

console.log("--------------")

const prompt = require("prompt-sync")({sigint:true})
let contactNum = prompt("Enter the no. to generate OTP :")

if(isNaN(contactNum) || (contactNum.length) != 10){
    console.log("Invalid Num")
}
else{
    // let extractnum = contactNum.slice(6)
    // // console.log(extractnum)
    // let otp = extractnum.padStart(10,"#")
    let otp = contactNum.slice(-4).padStart(10,"*")
    console.log(`OTP has been sent to Num : ${otp}`)
}

