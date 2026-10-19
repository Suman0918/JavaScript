//? VARIABLES IN JS....
//! A. var = It is a global scope variable
var x = 5;
console.log(x) 

//! 2. Declaration
var y;
console.log("Value of y before re-declaration :",y) // Output: undefined

//! 3. Initialization
var insti = "Pyspiders";
console.log("Value of insti after initialization :",insti)

//! 4. Redeclaration
var y = 15;
console.log("Value of y after re-declaration :",y)

//! 5. Re-initialization
insti='Qspiders';
console.log("Value of insti after re-initialization :",insti) 



//! Accisibilities ( Block scope and Function scope )

//! Block Scope
// Case 1: var is outside the block
var a = 10;
{
    console.log("Var initialized outside a Block :",a) 
}
// Case 2: var is inside the block
{
    var b = 20;
}
console.log("Var initialized inside a block :",b) 

//! Function Scope
// Case 1: var is outside the function
var c = 30;
function show(){
    console.log("Var initisialized outside a function :",c)
}
show()
// Case 2: var is inside the function (Variable is not accessible outside the function 
// and it becomes function scope not global scope)
function show1(){
    var d = 40;
}
//console.log("Var initisialized inside a function :",d)// Output: ReferenceError: d is not defined