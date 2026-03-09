// practice problem 01
/*
let arr = [20 , 14 , 12 , 46 , 34]
const prompt = require('prompt-sync')();
let a = prompt("Enter a number: ");
a = Number.parseInt(a)
arr.push(a)
console.log(arr)
*/

// practice problem 2 
/*
//Enter the number in que 1 till the 0 is added
let arr = [20 , 14 , 12 , 46 , 34]
let a;
do{
  
const prompt = require('prompt-sync')();
a = prompt("Enter a number: ");
a = Number.parseInt(a)
arr.push(a)
console.log(arr)
}while(a != 0);
console.log(arr)
*/
// practice problem 3 
//filter such that array is divisible by 10

let arr2 = [20 , 33 , 45 , 60 , 23 , 50]
let n = arr2.filter((x) => {
    return x%10 == 0
})
console.log(n)

// practice question 4
// create an array of square 
let arr = [2 , 4, 34, 23, 14, 5]
let a = arr.map((x) => {
    return x * x
})
console.log(a)
