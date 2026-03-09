let stdmarks = [10 ,10 , 20 , false , "Not present " , null]
console.log(stdmarks)
console.log(stdmarks[0])
console.log(stdmarks[1])
// adding the value to 6th index
stdmarks[6] = 20
console.log(stdmarks[2])
console.log(stdmarks[3])
console.log(stdmarks[4])
console.log(stdmarks[5])
console.log(stdmarks[6]) //c will return undefined

console.log("The marks of the students are " , stdmarks.length)
stdmarks[1] = 20
console.log(stdmarks)
// array is object
console.log(typeof stdmarks)

/*

// converting an array to a string of csv
let num = [1 , 2 , 3 , 4 ]
let b = num.toString()
console.log(b)
console.log(num)

// Joining a string
let c = num.join("-")
console.log(c , typeof c)

// popping a element
num.pop()
console.log(num)
*/


/*
let a = num.pop()
// it will display the popped element
console.log(num , a)

// pushing of element
let r = num.push(20)
console.log(num )
*/

/*
let r = num.shift() // removes the first number from array
console.log(r)
console.log(num)

*/
//unshift = adds the element to first 
//let r = num.unshift(67)
//console.log(r , num) 

/* 
// delete operator
let arr1 = [20 , 20 ,10 , 30 , 50 ]
  // console.log(arr1.length)
  //delete arr1[0]
//   array length do not change 
  //console.log(arr1)
  //console.log(arr1.length) 
let arr1more = [200 , 300 , 200 , 100 , 500 ]
let concatinationarr = arr1.concat(arr1more)
console.log(concatinationarr)
console.log(arr1 , arr1more)

*/

/*

//sorting methods
let arr1 = [2 , 1, 6, 4, 3, 6, 8, 10]
arr1.sort()
// sorting with the ones tens hundreds placce
console.log(arr1)

   // compare functions for ascending order
let compare = (a , b)=>{
    return a - b
}
arr1.sort(compare)
console.log(arr1)

   // compare functions for descending order
   let compare1 = (a , b)=>{
    return b - a
}
arr1.sort(compare1)
console.log(arr1)


*/


// ** Splice and slice

//adding the elements using splice
let num = [34, 45546, 324, 234,545, 5643]
// num.splice(from index ,delete 3 elements , elements values)
num.splice(2 , 3 , 101 , 102 , 103 , 105 ,106)
console.log(num)


// ** slice display values after the index element
let a = num.slice(2)
console.log(a)
 


