//? Difference b/w hoisting and temporary dead zone (TDZ)

// 1.var
console.log(a)

var a = 3 //output = undefined

// 2.let
//console.log(b)

//let b = 9  ReferenceError : cannot acces 'b' before initialization

// 3.const
//console.log(c)

//const c =100  ReferenceError : cannot acces 'c' before initialization
