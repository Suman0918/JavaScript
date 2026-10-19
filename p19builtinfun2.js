let movies =["KGF","Toxic","RRR","Dhurandar",90]

//! 11.map(callbackfun) = it iterates into existing array and returns the new array
// (OR) Calls a defined callback function on each element of an array, and returns an array that contains the results.
let res = movies.map((item) =>{
    console.log(item)
})
console.log(typeof res)

console.log()

//! 12.foreach(callbackfun) = it iterates into existing array and doest't return the array and return type is undefined
let res2 = movies.forEach((item) =>{
    console.log(item)
})
console.log(typeof res2)

//! 13.filter(callbackfun) = it will iterate through the array based on condition and returns elements of an array
let num = [10,27,33,40,90]
let evenNums = num.filter((num) =>{
    return num % 2 == 0    
})
console.log(evenNums , typeof evenNums)

//! 14. reduce() = Calls the specified callback function for all the elements in an array.
//  The return value of the callback function is the accumulated result, 
// and is provided as an argument in the next call to the callback function.
let arr =[10,20,'hi',true,2.7]
let sum = arr.reduce((acc,curval) => {
    return acc + curval
})
console.log(sum , typeof sum)
arr.redu