let personal = {
    Name : 'Tommy',
    Age : 36,
    gender : "Male",
    address : "BTM",
    contact : 741587415,
    isavialable : false
}

//! 1. Keys() :- returns the keys in the form of array
// console.log(Object.keys(personal))

//! 2. values() :-returns the Values in the form of array
// console.log(Object.values(personal))

//! 3. entries() :- Keys + Values
// console.log(Object.entries(personal))

//! 4. assign() :- updates the values of 1 or more objects to targeted object.
let mock = {
    Python : "1*",
    SQL : "*",
    WebTech : "1*"
}

let updated = Object.assign(personal,mock)
console.log(updated)

//! 5. Seal() :- Prevents from adding and deleting the items but the items can be updated
Object.seal(mock)
mock.powerBI = "1*"
delete mock.WebTech
mock.Python = "**"
console.log(mock)

//! 6. Freeze() :- Prevents from adding , deleting and updating the items
Object.freeze(mock)
mock.powerBI = "1*"
delete mock.WebTech
mock.Python = "***"
console.log(mock)