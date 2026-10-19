// Object : it is similar to dictionary in python (no '' req for key in the form of str)
let personaldetails = {
    Name : 'Tommy',
    age : 25,
    address : "BTM Layout",
    gender : 'Male',
    contact : 9654667677,
    isavailable : true,
    27 : 99
}

console.log(personaldetails)

//! Add new KVP to the existing object
personaldetails.email = "tommy108@gmal.com"
console.log(personaldetails)

//! Updating the value
personaldetails.isavailable = false
console.log(personaldetails)  

//! Deleting the item(KVP)
delete personaldetails.email
delete personaldetails[27]
console.log(personaldetails)

//! String Interpolation is similar to String Formatting in pyrhon here we use ` ` and ${} to acces the value of an variable
let name = 'Iron Man'
let age = 27
console.log(`My Name is ${name} and i am ${age} years old`)

//! Fetching the values
console.log(personaldetails.Name)
//! Fetching the values using String Interpolation
console.log(`${personaldetails.Name}'s gender is ${personaldetails.gender}`)

//!for-in => used to iterate through the Object
//  i = Will hold the Keys
// object[i] => will hold the values

for(let i in personaldetails){
    console.log(i , personaldetails[i])
}