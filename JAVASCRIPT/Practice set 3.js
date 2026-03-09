/* let a = 5;
let b = 3;
console.log("a+b = " , a + b )
console.log("a*b = " , a * b )
console.log("a/b = " , a / b )
console.log("a**b = " , a**b)
console.log("a % b =" , a%b)


// question 1 
let marks = {
    harry : 90,
    satvik: 45,
    abc : 45,
}
//Method 1
for(let i = 0 ; i < Object.keys(marks).length ; i++ ){
    console.log("The marks of " + Object.keys(marks)[i] + " are " + marks[Object.keys(marks)[i]])
}
//Method 2
for(let i in marks)
{
    console.log("The marks of " + i + " are " + marks[i]) 
}

*/

// Question 3
/*const prompt = require("prompt-sync")();

let cn = 4;
let i;

while (i != cn) {
    i = prompt("Enter a number: ");
    console.log("Try Again !!");
}

console.log("You have entered the correct number!");
*/
//QUESTION 4

const mean = (a , b , c , d) => {
    return(a+b+c+d / 4)
}
console.log(mean(4 ,4 , 5 , 6))