//! C. Const = 

//declaration
//const a; declaration is not possible

//initialization
const a = 99
console.log(a)

//re-initialization
//a = 999;
//console.log(a); TypeError: Assignment to constant variable

//Accesibilities :-

//Block :-
//Case 1 : const outside a block
const b = 108
{
    console.log(b)
}
//Case 2: Const inside a block
{
    const c = "hello"
}
//console.log(c) ReferenceError: c is not defined

//function :-
//Case 1 : const outside a function
const d = "$%"
function show(){
    console.log(d)
}
show()
//Case 2 : const inside a function
function test(){
    const z ="py"
}
//console.log(z)  ReferenceError: z is not defined
test()