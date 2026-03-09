let arr = [20 , 40 , 50]
// Basically .map creates a new array of the existing array and we can return values
/*
let a = arr.map((value) =>{
    console.log(value)
    return value + 1
})
console.log(a)
*/

//////ARRAY MAP methods

// such that we can perform multiple operations on new created array using map
let a = arr.map((value , index , array) =>{
    console.log(value , index , array)
    return value + index
})
console.log(a) 

/////ARRAY FILTER METHOd

let arr2 = [30 ,10 , 45 , 21 , 6 , 90]
let a2 = arr2.filter((a) => {
    return a < 20
})
console.log(a2 , arr2)

// ARRAY REDUCE METHOD
let arr3 = [2 , 45, 34, 23, 12, 4, 6 ]
// it will add the two number and then it will add result with 3rd number in array efor ex =  2 + 45 = 47 and 47 + 34 = 81 and 82 + 23 = 105
let a3  = arr3.reduce((h1 , h2 ) => {
    return h1+h2
})
console.log(a3)


// making of a function
const reducefunction = (h1 , h2) =>
{
    return h1 + h2
}
let newarr3 = arr3.reduce(reducefunction)
console.log(newarr3)