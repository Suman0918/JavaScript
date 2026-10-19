//! Functions => These are the reusable Codes which can be called for n no. of times when required...

//! Types 
// 1. Named function
// 2. Anonymous function
// 3. Arrow function
// 4. Built-in function
// 5. IIFE function
// 6. Call-back function
// 7. Higher-ordered function

//! 1. Named Function => These are the functions which have a name and can be called by their name when required.
function display(){
    console.log("Hello World")
}
display()

//! 2. Anonymous Function => These are the functions which do not have a name and can be called by their variable name when required.
let greet = function(){
    console.log("Hi from Anonymous Function")
}
greet()

//! 3. Arrow Function => These are the functions which are defined using the arrow (=>) syntax and can be called by 
// their variable name when required.
let show = () => {
    console.log("Hi from Arrow Function")
}
show()

//! Non-default and Default parameters
//! Default parameters are used when we are not passing any arg during the function call ,it helps to store the value if the value is not given
//! Default value will be having the least priority
//! Default parameter must be given after non-default  

let add = (a , b) =>{
    console.log(a + b)
}
add(10,20)
add(10,'py')
add(10) //NaN
add(20,undefined) //NaN
add() //NaN

console.log("<---------->")

let sub = function( c , d =20 ) {
    console.log(c - d )
}
sub(20,5)//Default value d = 20 is overwritten by Argument 5 passed by the User
sub(20)

console.log("<---------->")

//! Note 1 : In Below example the function is been called before definig the function and we will get the output as expected because
//  here we are using function declaration (Named Funt)...So Funt Hoisting can be done using funct declaration
mul1(5,10)

function mul1(x , y ){
    console.log(x * y)
}

//! Note 2 : In Below example the function is been called before definig the function and we will get ERROR because here we are 
// using function expression ( Anonymous OR Arrow )...SInce the function is assigned to a variable Hoisting is NOT POSSIBLE
// mul2(5,10)

// let mul2 =function(x , y){
//     console.log ( x * y)  ReferenceError: Cannot access 'mul2' before initialization
// }

//! Return Keyword

function hi(a,b){
    return (a+b)
}
console.log(hi(4,5))

console.log("<--------->")

let hello = (s ,t) =>{
    console.log("Hello")
    console.log(s+t)
    return s - t
    console.log("Bye") // ureachebale
}

let result = hello(10,5)
console.log(result)

//! Rest Operator OR Rest Parameter(...) = it is used to accept multiple arguments at a single function calling (Single variable or parameter).
//! returns array of elements
function rest(...a){
    console.log(a)
}
rest(10,20,20,"hi",true)











