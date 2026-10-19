//! 12. padend(maxlen,fill char) :- Pads the fill char at the trailing position
let s ="pyspiders$"
console.log(s.padEnd(11,"@"))

//! 13. indexof(char) :- returns the index no. of the first occurance of an char,if not present returns -1
console.log(s.indexOf("s"))
console.log(s.indexOf("S"))
console.log(s.indexOf("ers"))

//! 14. charAt(index) :- returns the char when specified the index value
console.log(s.charAt(0))
console.log(s.charAt(8))
console.log(s.charAt(9)) // index out of bound = empty

//! 15. charCodeAt(index) :- returns the ASCII value of an char with the help of index value
console.log(s.charCodeAt(9))
console.log(s.charCodeAt(0))
console.log(s.charCodeAt(11))// returns NaN Since index out of bound