// create a string and add a number to the string 
let a = "abc"
let b = 10
console.log(a + b)

// using typeof operator to finding type
console.log(typeof a+b)

// creating a consntant object 
const publisher = {
    name : "Satvik",
    age : 20,
    isstudnet : true
} 
publisher['branch'] = "CSE"
console.log(publisher)

// Creating a dictionary 
const dict = { 
    Serendipity : "The occurrence of events by chance in a happy or beneficial way.",
    Ineffable : "Too great or extreme to be expressed in words. (Example: The beauty of the universe is ineffable.",
    Ubiquitous : "Present, appearing, or found everywhere.",
    Perspicacious : "Having a keen insight or understanding of things. (Example: The detective was perspicacious in solving complex cases."
}
console.log(dict.Perspicacious)
console.log(dict['Ubiquitous'])