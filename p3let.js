//! B. let = it is a block/function scoped variable
let a =10
console.log(a)

//! 1. Declaration
let b;
console.log("Value of b before re-declaration :",b) // Output: undefined

//! 2. Initialization
let insti = "Pyspiders";
console.log("Value of insti before re-initialization :",insti)

//! 3. Re-Declaration
// let b = 15;  Output: SyntaxError: Identifier 'b' has already been declared

//! 4. Re-initialization
insti='Qspiders'; 
console.log("Value of insti after re-initialization :",insti)

//! Accesibilities ( Block scope and Function scope )

//! Block Scope
// Case 1: let is outside the block
let c = 10;
{
    console.log("Let initialized outside a Block :",c) 
}
// Case 2: let is inside the block
{
    let d = 20;
}
//console.log("Let initialized inside a block :",d) // Output: ReferenceError: d is not defined


//! Function Scope
// Case 1: let is outside the function
let x = 30
function show(){
    console.log("let initialized Outside a function :",x)
}
show()
// Case 2: let is inside the fuction
function test(){
    let y = 90
}
//console.log("let initialized inside a function :",y) // Output: ReferenceError: y is not defined
