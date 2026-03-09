// Question 1
let str = "Har\""
console.log(str.length)

//Question 2
// returns true if key is present inside the word
const word = 'It is a pleasant day'
const key = 'day2'
console.log(word.includes(key))

//QUestion 3 converting to upper case
console.log(word.toUpperCase())
console.log(word.toLowerCase())

//Question 4 slicing
let str1 = 'Please pay the Rs2000'
//let amt = str1.slice(17)
//console.log(amt)
//console.log(typeof amt)
// output will be the string so to convert the string to number 
let newamt = Number.parseInt(str1.slice(17))
console.log(typeof newamt)

//Question 5 we are trying to change the 3rd index to w  
let friend = 'satvik'
friend[3] = "w"
console.log(friend)
// It do not show the result because strings are immutable