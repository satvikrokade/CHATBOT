let num = [ 3 , 4 , 6 , 2 , 1 ]
/*
for(let i = 0 ;  i < num.length ; i++)
{
    console.log(num[i])
}

// will print square of each term
num.forEach((element) => {
    console.log(element*element)
})

*/
let name = "Satvik"
let arr =Array.from(name)
console.log(arr)


// ********* for of /// directly prints the array elements
for(let i of num)
{
    console.log(i)
}

// ********** for in  // returns the keys or index starting from 0
for(let i in num)   
{
    console.log(i)
}
        
