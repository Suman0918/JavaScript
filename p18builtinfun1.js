//! Built- in Functions

let movies =["KGF","Toxic","RRR","Dhurandar",90]
console.log(movies,typeof movies)

//! 1.tostring() = Obj --> Str
let str = movies.toString()
console.log(str, typeof str )

//! 2.pop() = Remove element from last Position
console.log(movies.pop())
console.log(movies)

//! 3.push(elements) = Add elements to last Position
movies.push("GOT" , "Marvel")
console.log(movies)

//! 4.shift() = Removes element from first Position
movies.shift()
console.log(movies)

//! 5.unshift(elements) = Add elements to the first Position
movies.unshift(99 , "OM")
console.log(movies)

//! 6.join(sep) = joins all the given elements using separator 
let join = movies.join(" -$- ")
console.log(join)

//! 7.concat() = combines two or more arrays and returns a new array 
let movies2 = ["gaja","JaiHo"]
let concat = movies.concat(movies2 , 10 ,[true,3.14,"true"])
console.log(concat)

//! 8.Slice(start,end) = returns a section of copy of an array taking the start and stop value
console.log(movies.slice(0,3))
console.log(movies.slice(-1,-3)) //returns empty arr

//! 9.Spice() = it removes the elements from existing array
let spice = movies.splice(3,2)
console.log(spice)
console.log(movies)

//! 10.reverse() = reverses the existing array and mutates the array and returns reference to the same array
console.log(movies.reverse())