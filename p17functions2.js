//! 5.IIFE = Immediately Invoked (Call) Function Expression => These are the functions which are defined and called immediately after their definition.
//! syntax => (function(){})() or (()=>{})(Caliing the function))

let a = 30
let b = 20
console.log(a + b); //! Without semicolon, TypeError: console.log(...) is not a function , console.log() and IIFE functions are merging together
                   //! To avoid this we must compulsorily ise semicolon (;) after the console.log() function

((a,b) => {
    console.log(a + b)
    return a -b
})
console.log((5, 3))

//! 7.higher-ordered function => These are the functions which can take another function as an argument or can return a function as a result.
//! 6.Call-back Function => These are the functions which are passed as an argument to another function and can be called inside that function when required.

function display1(){
    console.log("Monday")
}

function display2(){
    console.log("Tuesday")
}

function display3(){
    console.log("Wednesday")
}

display1(display2()) // Innermost function executes first and then outer function executes
display3()
display1(display2(display3()))

//? difference between Call-back and Higher-ordered function 

