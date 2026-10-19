// Expresions :- Combinations of Operand and operators
// 1. Arithmetic Operator

let a = 10
let b = 20
console.log("a + b =",a + b)
console.log("a - b =",a - b)
console.log("a * b =",a * b)
console.log("a / b =",a / b)
console.log("a % b =",a % b)
console.log("a ** b =",a ** b)

//! Increment and Decrement
//! Pre (++x) = First Incre/Dec and then Print
//! Post(x++) = First Print and then Incre/Dec
let x =5
console.log(x)
console.log(--x)
console.log(x++)
console.log(++x)

//! 2. Comparision Operators ( >= , <= , == , != , === , !== , < , > )

let c = 10
let d = "10"
let e = 20
console.log(c == d) // it will check only the value not the datatype
console.log(c === d)// it will check both value and datatype  
console.log(c != d) // it will check only the value not the datatype
console.log(c !== d)// it will check both value and datatype 

//! 3. Logical Operators ( && , || , !)

console.log(c >= d && c > e )
console.log(c >= d || c > e )
console.log(!(c >= d && c > e ))

//! 4. Ternary Operator (condition ? "true" : "false")

let age = 18
let result = (age >= 18) ? "You are eligible to vote" : "You are not eligible to vote"
console.log(result)

//! 5. Assignment Operators ( = , += , -= , *= , /= , %= , **= )

let f = 10
f += 5 // f = f + 5
console.log(f)
f -= 5 // f = f - 5
console.log(f)
f *= 5 // f = f * 5
console.log(f)
f /= 5 // f = f / 5
console.log(f)
f %= 5 // f = f % 5
console.log(f)
f **= 5 // f = f ** 5
console.log(f)
